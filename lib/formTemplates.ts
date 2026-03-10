import { FormTemplate } from '@/types';

export const FORM_TEMPLATES: FormTemplate[] = [
  {
    id: 'care_monitoring',
    name: 'ケアプラン モニタリング記録',
    category: 'care_record',
    outputFormats: ['excel'],
    fields: [
      { id: 'resident_name',  label: '利用者氏名',     type: 'text',     required: true,  aiHint: '利用者・入居者の氏名' },
      { id: 'date',           label: '実施日',          type: 'date',     required: true,  aiHint: '記録の実施日・モニタリング実施日' },
      { id: 'staff_name',     label: '担当職員',        type: 'text',     required: true,  aiHint: '担当職員・記録者の氏名' },
      { id: 'goal_status',    label: '目標達成状況',    type: 'textarea', required: true,  aiHint: 'ケア目標の達成状況・進捗' },
      { id: 'physical_status',label: '身体状況',        type: 'textarea', required: false, aiHint: '利用者の身体的な状態・バイタル・健康状態' },
      { id: 'mental_status',  label: '精神・心理状況',  type: 'textarea', required: false, aiHint: '気分・意欲・認知面の状態' },
      { id: 'adl_status',     label: 'ADL状況',         type: 'textarea', required: false, aiHint: '日常生活動作（食事・排泄・移動・入浴等）の状況' },
      { id: 'issues',         label: '課題・問題点',    type: 'textarea', required: false, aiHint: '現在の課題、困りごと、改善が必要な点' },
      { id: 'next_action',    label: '今後の方針',      type: 'textarea', required: false, aiHint: '今後の支援方針、次回の対応策' },
      { id: 'plan_revision',  label: 'プラン変更要否',  type: 'select',   required: false, options: ['変更なし', '要変更', '検討中'], aiHint: 'ケアプランの変更が必要かどうか' },
    ]
  },
  {
    id: 'service_meeting',
    name: 'サービス担当者会議 議事録',
    category: 'meeting',
    outputFormats: ['excel', 'word'],
    fields: [
      { id: 'meeting_date',   label: '開催日',          type: 'date',     required: true,  aiHint: '会議・打ち合わせの開催日' },
      { id: 'location',       label: '開催場所',        type: 'text',     required: false, aiHint: '会議の場所・会場' },
      { id: 'resident_name',  label: '利用者氏名',      type: 'text',     required: true,  aiHint: '議題の対象となる利用者氏名' },
      { id: 'attendees',      label: '出席者',          type: 'textarea', required: true,  aiHint: '参加者・出席者の氏名・所属・職種' },
      { id: 'agenda',         label: '議題',            type: 'textarea', required: true,  aiHint: '会議の議題・テーマ・検討事項' },
      { id: 'discussion',     label: '審議内容・発言要旨', type: 'textarea', required: true, aiHint: '会議での発言内容・討議の内容・各担当者の意見' },
      { id: 'decisions',      label: '決定事項',        type: 'textarea', required: true,  aiHint: '会議で決まったこと・合意事項・結論' },
      { id: 'next_meeting',   label: '次回開催予定',    type: 'text',     required: false, aiHint: '次回会議の日程・予定' },
    ]
  },
  {
    id: 'internal_meeting',
    name: '社内会議 議事録',
    category: 'internal',
    outputFormats: ['word', 'excel'],
    fields: [
      { id: 'meeting_date',   label: '開催日',          type: 'date',     required: true,  aiHint: '会議の開催日' },
      { id: 'meeting_name',   label: '会議名',          type: 'text',     required: true,  aiHint: '会議・ミーティングの名称' },
      { id: 'facilitator',    label: '司会者',          type: 'text',     required: false, aiHint: '司会・ファシリテーターの氏名' },
      { id: 'attendees',      label: '出席者',          type: 'textarea', required: true,  aiHint: '参加者の氏名・部署' },
      { id: 'agenda',         label: '議題',            type: 'textarea', required: true,  aiHint: '会議の議題・アジェンダ' },
      { id: 'discussion',     label: '討議内容',        type: 'textarea', required: true,  aiHint: '会議での議論・発言・検討内容' },
      { id: 'decisions',      label: '決定事項・TODO',  type: 'textarea', required: true,  aiHint: '決定事項・アクションアイテム・担当者・期限' },
      { id: 'next_meeting',   label: '次回予定',        type: 'text',     required: false, aiHint: '次回会議の日程' },
    ]
  },
  {
    id: 'service_manual',
    name: 'サービス手順書',
    category: 'manual',
    outputFormats: ['word'],
    fields: [
      { id: 'service_name',   label: 'サービス名',      type: 'text',     required: true,  aiHint: 'サービス・業務・手順の名称' },
      { id: 'target',         label: '対象者・対象場面', type: 'text',    required: false, aiHint: '誰が対象か・どのような場面で使うか' },
      { id: 'purpose',        label: '目的',            type: 'textarea', required: true,  aiHint: 'このサービス・手順の目的・なぜ行うか' },
      { id: 'preparation',    label: '準備物・環境設定', type: 'textarea', required: false, aiHint: '必要な物品・道具・事前準備' },
      { id: 'steps',          label: '手順（ステップ）', type: 'textarea', required: true,  aiHint: '具体的な手順・ステップ・やり方の順序' },
      { id: 'cautions',       label: '注意事項・禁忌',  type: 'textarea', required: false, aiHint: '注意すること・してはいけないこと・リスク' },
      { id: 'notes',          label: '備考',            type: 'textarea', required: false, aiHint: 'その他の補足・参考情報' },
    ]
  },
];
