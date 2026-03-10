import {
  Document,
  Packer,
  Paragraph,
  Table,
  TableRow,
  TableCell,
  TextRun,
  HeadingLevel,
  AlignmentType,
  WidthType,
  BorderStyle,
  ShadingType,
} from 'docx';
import { FormTemplate } from '@/types';
import { format } from 'date-fns';

export async function generateWord(
  template: FormTemplate,
  fields: Record<string, string>
): Promise<Buffer> {
  const rows = template.fields.map(field => {
    return new TableRow({
      children: [
        new TableCell({
          width: { size: 30, type: WidthType.PERCENTAGE },
          shading: { type: ShadingType.SOLID, color: 'E9EEF7', fill: 'E9EEF7' },
          children: [
            new Paragraph({
              children: [
                new TextRun({
                  text: `${field.label}${field.required ? ' *' : ''}`,
                  bold: true,
                  size: 22,
                }),
              ],
            }),
          ],
        }),
        new TableCell({
          width: { size: 70, type: WidthType.PERCENTAGE },
          children: [
            new Paragraph({
              children: [
                new TextRun({
                  text: fields[field.id] ?? '',
                  size: 22,
                }),
              ],
            }),
          ],
        }),
      ],
    });
  });

  const doc = new Document({
    sections: [
      {
        children: [
          new Paragraph({
            text: template.name,
            heading: HeadingLevel.HEADING_1,
            alignment: AlignmentType.CENTER,
          }),
          new Paragraph({
            children: [
              new TextRun({
                text: `生成日: ${format(new Date(), 'yyyy年MM月dd日')}`,
                size: 18,
                color: '666666',
              }),
            ],
            alignment: AlignmentType.RIGHT,
          }),
          new Paragraph({ text: '' }),
          new Table({
            width: { size: 100, type: WidthType.PERCENTAGE },
            rows,
          }),
        ],
      },
    ],
  });

  const buffer = await Packer.toBuffer(doc);
  return buffer;
}

export function generateWordFileName(template: FormTemplate, fields: Record<string, string>): string {
  const dateStr = format(new Date(), 'yyyyMMdd');
  const residentName = fields['resident_name'] ?? '';
  return `${dateStr}_${residentName ? residentName + '_' : ''}${template.name}.docx`;
}
