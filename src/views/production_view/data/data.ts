import { ref } from "vue";

//定义图号数据类型
export interface DrawInfo {
  draw_id: number; //图纸id
  draw_no: string; //'图号')
  repl_no: string; //'替代号')
  part_name: string; //'零件名称')
  material: string; //'材料')
  spec: string; //'规格')
}
//定义工序数据类型
export interface ProcInfo {
  proc_id: number; //'工艺id')
  draw_id: number; //'图纸id')
  proc_idx: number; //工序序号
  procedure: string; //'工序')
  proc_content: string; //'工序内容')
  aux_manhr: string; //'辅助工时')
  manhr_per_unit: string; //'单件工时')
}

//定义行展开的数据类型定义继承DrawInfo+ProcInfoa工序组
export interface DrawItem extends DrawInfo {
  process: ProcInfo[]; //工序内容数组
}
//const procesList01 = <ProcInfo[]>([]);
const procesList01: ProcInfo[] = [
  {
    proc_id: 1,
    draw_id: 1,
    proc_idx: 1,
    procedure: "下料",
    proc_content: "按图下料",
    aux_manhr: "5",
    manhr_per_unit: "20"
  },
  {
    proc_id: 2,
    draw_id: 1,
    proc_idx: 2,
    procedure: "数铣",
    proc_content: "按图加工",
    aux_manhr: "5",
    manhr_per_unit: "10"
  },
  {
    proc_id: 3,
    draw_id: 1,
    proc_idx: 3,
    procedure: "钳",
    proc_content: "钳入铜套去毛刺",
    aux_manhr: "5",
    manhr_per_unit: "5"
  },
  {
    proc_id: 4,
    draw_id: 1,
    proc_idx: 4,
    procedure: "喷塑",
    proc_content: "表面喷塑色号JXB015",
    aux_manhr: "20",
    manhr_per_unit: "5"
  }
];
//let procesList02 = <ProcInfo[]>([]);
const procesList02: ProcInfo[] = [
  {
    proc_id: 1,
    draw_id: 2,
    proc_idx: 1,
    procedure: "钳",
    proc_content: "按图下料",
    aux_manhr: "15",
    manhr_per_unit: "5"
  },
  {
    proc_id: 2,
    draw_id: 2,
    proc_idx: 2,
    procedure: "线切割",
    proc_content: "按图线切割成型",
    aux_manhr: "15",
    manhr_per_unit: "180"
  },
  {
    proc_id: 3,
    draw_id: 2,
    proc_idx: 3,
    procedure: "表",
    proc_content: "本色阳极化",
    aux_manhr: "30",
    manhr_per_unit: "5"
  }
];

export const detaildrawList = ref<DrawItem[]>([]);

detaildrawList.value = [
  {
    draw_id: 1,
    draw_no: "JXZ-87942-060",
    repl_no: "48231077S0422ESCJX",
    part_name: "桌板支架",
    material: "45#",
    spec: "δ=18",
    process: procesList01
  },
  {
    draw_id: 2,
    draw_no: "JXZ-1021603-4-5-156",
    repl_no: "1019182-203CJX",
    part_name: "垫圈",
    material: "2A12 T4",
    spec: "δ=2",
    process: procesList02
  }
];

const detaildrawList1 = [
  {
    draw_id: 1,
    draw_no: "JXZ-87942-060",
    repl_no: "48231077S0422ESCJX",
    part_name: "桌板支架",
    material: "45#",
    spec: "δ=18",
    process: [
      {
        proc_id: 1,
        draw_id: 1,
        proc_idx: 1,
        procedure: "下料",
        proc_content: "按图下料",
        aux_manhr: "5",
        mahr_per_unit: "20"
      },
      {
        proc_id: 2,
        draw_id: 1,
        proc_idx: 2,
        procedure: "数铣",
        proc_content: "按图加工",
        aux_manhr: "5",
        mahr_per_unit: "10"
      },
      {
        proc_id: 3,
        draw_id: 1,
        proc_idx: 3,
        procedure: "钳",
        proc_content: "钳入铜套去毛刺",
        aux_manhr: "5",
        mahr_per_unit: "5"
      },
      {
        proc_id: 4,
        draw_id: 1,
        proc_idx: 4,
        procedure: "喷塑",
        proc_content: "表面喷塑色号JXB015",
        aux_manhr: "20",
        mahr_per_unit: "5"
      }
    ]
  },
  {
    draw_id: 2,
    draw_no: "JXZ-1021603-4-5-156",
    repl_no: "1019182-203CJX",
    part_name: "垫圈",
    material: "2A12 T4",
    spec: "δ=2",
    process: [
      {
        proc_id: 1,
        draw_id: 2,
        proc_idx: 1,
        procedure: "钳",
        proc_content: "按图下料",
        aux_manhr: "15",
        mahr_per_unit: "5"
      },
      {
        proc_id: 2,
        draw_id: 2,
        proc_idx: 2,
        procedure: "线切割",
        proc_content: "按图线切割成型",
        aux_manhr: "15",
        mahr_per_unit: "180"
      },
      {
        proc_id: 3,
        draw_id: 2,
        proc_idx: 3,
        procedure: "表",
        proc_content: "本色阳极化",
        aux_manhr: "30",
        mahr_per_unit: "5"
      }
    ]
  }
];
export { detaildrawList1 };
