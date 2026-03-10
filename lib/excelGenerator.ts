import ExcelJS from 'exceljs';
import { FormTemplate } from '@/types';
import { format } from 'date-fns';

export async function generateExcel(
  template: FormTemplate,
  fields: Record<string, string>
): Promise<Buffer> {
  const workbook = new ExcelJS.Workbook();
  const sheet = workbook.addWorksheet(template.name);

  sheet.getColumn(1).width = 25;
  sheet.getColumn(2).width = 60;

  // タイトル行
  sheet.mergeCells('A1:B1');
  const titleCell = sheet.getCell('A1');
  titleCell.value = template.name;
  titleCell.font = { bold: true, size: 14, color: { argb: 'FFFFFFFF' } };
  titleCell.alignment = { horizontal: 'center' };
  titleCell.fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: 'FF1E6FBF' } };

  // 生成日
  sheet.mergeCells('A2:B2');
  const dateCell = sheet.getCell('A2');
  dateCell.value = `生成日: ${format(new Date(), 'yyyy年MM月dd日')}`;
  dateCell.alignment = { horizontal: 'right' };
  dateCell.font = { size: 10, color: { argb: 'FF666666' } };

  // 各フィールド行
  template.fields.forEach((field, index) => {
    const rowNum = index + 3;
    const labelCell = sheet.getCell(`A${rowNum}`);
    const valueCell = sheet.getCell(`B${rowNum}`);

    labelCell.value = `${field.label}${field.required ? ' *' : ''}`;
    labelCell.font = { bold: true, size: 11 };
    labelCell.fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: 'FFE9EEF7' } };
    labelCell.border = {
      top: { style: 'thin' },
      bottom: { style: 'thin' },
      left: { style: 'thin' },
      right: { style: 'thin' }
    };
    labelCell.alignment = { vertical: 'top', wrapText: true };

    valueCell.value = fields[field.id] ?? '';
    valueCell.alignment = { wrapText: true, vertical: 'top' };
    valueCell.border = {
      top: { style: 'thin' },
      bottom: { style: 'thin' },
      left: { style: 'thin' },
      right: { style: 'thin' }
    };
    valueCell.font = { size: 11 };

    if (field.type === 'textarea') {
      sheet.getRow(rowNum).height = 60;
    } else {
      sheet.getRow(rowNum).height = 22;
    }
  });

  const buffer = await workbook.xlsx.writeBuffer();
  return Buffer.from(buffer);
}

export function generateFileName(template: FormTemplate, fields: Record<string, string>): string {
  const dateStr = format(new Date(), 'yyyyMMdd');
  const residentName = fields['resident_name'] ?? '';
  return `${dateStr}_${residentName ? residentName + '_' : ''}${template.name}.xlsx`;
}
