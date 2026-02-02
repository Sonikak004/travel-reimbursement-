import { jsPDF } from 'jspdf';
import autoTable from 'jspdf-autotable';
import { formatCurrency } from './currency';
import { format } from 'date-fns';

export const generatePDF = async (entries, monthName) => {
    const doc = new jsPDF();

    // 1. Load Logo (for headers if needed, or just placing it)
    // We will place it in the Title cell using didDrawCell
    let imgData = null;
    try {
        const response = await fetch('/logo.png');
        if (response.ok) {
            const blob = await response.blob();
            imgData = await new Promise((resolve) => {
                const reader = new FileReader();
                reader.onloadend = () => resolve(reader.result);
                reader.readAsDataURL(blob);
            });
        }
    } catch (e) {
        console.warn("Logo loading failed:", e);
    }

    // Prepare Data
    let totalAmount = 0;
    const dataRows = entries.map(entry => {
        const amount = Number(entry.amount || 0);
        totalAmount += amount;
        return [
            format(new Date(entry.date), 'dd/MM/yyyy'),
            entry.travelType,
            `${entry.from} -> ${entry.to}`,
            entry.mode,
            entry.kms ? `${entry.kms} km` : '-',
            formatCurrency(amount).replace('₹', '')
        ];
    });

    // Build the SINGLE body array
    const body = [];

    // 1. TITLE ROW
    body.push([
        {
            content: 'Expense Reimbursement Form',
            colSpan: 6,
            styles: {
                halign: 'center',
                valign: 'middle',
                fontSize: 16,
                fontStyle: 'bold',
                minCellHeight: 20
            }
        }
    ]);

    // 2. DETAILS ROWS (Vertical, 3 rows, same table)
    // Row 1: Name
    body.push([
        { content: 'Name', styles: { fontStyle: 'bold' } },
        { content: 'Kumar Kannaiyan', colSpan: 5 }
    ]);

    // Row 2: Reimbursement Month
    body.push([
        { content: 'Reimbursement Month', styles: { fontStyle: 'bold' } },
        { content: monthName, colSpan: 5 }
    ]);

    // Row 3: Date of Submission
    body.push([
        { content: 'Date of Submission', styles: { fontStyle: 'bold' } },
        { content: format(new Date(), 'dd/MM/yyyy'), colSpan: 5 }
    ]);

    // Spacer if needed? No, strict excel.

    // 3. HEADER ROW
    // We treat this as a body row but styled differently
    body.push([
        { content: 'Date', styles: { fontStyle: 'bold', fillColor: [220, 220, 220] } },
        { content: 'Type', styles: { fontStyle: 'bold', fillColor: [220, 220, 220] } },
        { content: 'Description', styles: { fontStyle: 'bold', fillColor: [220, 220, 220] } },
        { content: 'Mode', styles: { fontStyle: 'bold', fillColor: [220, 220, 220] } },
        { content: 'Kms', styles: { fontStyle: 'bold', halign: 'right', fillColor: [220, 220, 220] } },
        { content: 'Amount', styles: { fontStyle: 'bold', halign: 'right', fillColor: [220, 220, 220] } }
    ]);

    // 4. DATA ROWS
    dataRows.forEach(row => {
        // Apply alignment for numeric cols
        row[4] = { content: row[4], styles: { halign: 'right' } }; // Kms
        row[5] = { content: row[5], styles: { halign: 'right' } }; // Amount
        body.push(row);
    });

    // 5. TOTAL ROW
    body.push([
        { content: 'Total', colSpan: 5, styles: { halign: 'right', fontStyle: 'bold' } },
        { content: formatCurrency(totalAmount).replace('₹', ''), styles: { halign: 'right', fontStyle: 'bold' } }
    ]);

    // 6. SIGNATURES (Strict 2 rows)
    // Row 1
    body.push([
        { content: 'Employee Signature', colSpan: 2, styles: { fontStyle: 'bold', valign: 'middle' } },
        { content: '', colSpan: 4 }
    ]);
    // Row 2
    body.push([
        { content: 'Approved by Reporting Manager / Team Leader Sign', colSpan: 2, styles: { fontStyle: 'bold', valign: 'middle' } },
        { content: '', colSpan: 4 }
    ]);


    // GENERATE TABLE
    autoTable(doc, {
        startY: 10,
        body: body,
        theme: 'grid', // Strict grid borders
        styles: {
            lineColor: [0, 0, 0],
            lineWidth: 0.1,
            textColor: [0, 0, 0],
            fontSize: 10,
            cellPadding: 1.5 // Tight excel-like padding
        },
        columnStyles: {
            0: { cellWidth: 25 },
            1: { cellWidth: 25 },
            2: { cellWidth: 'auto' }, // Desc takes space
            3: { cellWidth: 25 },
            4: { cellWidth: 25 },
            5: { cellWidth: 30 }
        },
        didDrawCell: (data) => {
            // Logo Injection in Title Row
            if (data.row.index === 0 && data.column.index === 0 && imgData) {
                // Place logo at top-left of the merged cell
                doc.addImage(imgData, 'PNG', data.cell.x + 2, data.cell.y + 2, 40, 15);
            }
        }
    });

    doc.save(`Reimbursement_${monthName.replace(' ', '_')}.pdf`);
};
