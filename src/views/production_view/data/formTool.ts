import { ref, h } from "vue";
import type { Ref } from "vue";
import { ElInput, ElMessage } from "element-plus";
import type { DrawInfo, ProcInfo, DrawItem } from "./data";
import { detaildrawList, detaildrawList1} from "./data";
//import { highLightRender } from "./tableUtils";
/**
 * 搜索高亮渲染函数（给表格列用）
 */
export function highLightRender(text: string, highlightKey: Ref<string>) {
  if (!highlightKey.value) return text;
  const key = highlightKey.value.toLowerCase().trim();
  const content = String(text || "");
  if (!content.toLowerCase().includes(key)) return content;

  // 全局匹配所有出现的关键词，全部高亮
  const regex = new RegExp(`(${key})`, "gi");
  const fragments = content.split(regex);

  return h(
    "span",
    null,
    fragments.map(str => {
      if (str.toLowerCase() === key) {
        // 匹配到的文字：黄底高亮
        return h(
          "span",
          {
            style: {
              backgroundColor: "#fff566",
              color: "#000",
              padding: "1px 3px",
              borderRadius: "2px",
              fontWeight: "bold"
            }
          },
          str
        );
      }
      return str;
    })
  );
}
////宽度参数
const ColWidth = {
  S1: 60,
  S2: 70,
  S3: 100,
  M1: 150
};

/////固定属性主表行展开列：（包含修改行、排序列、筛选列）
// 表格列配置（抽离到 TS 文件）
// 编辑行的类型（你自己的结构）
export function drawingColumnsConfig(
  editMap: Ref<any>,
  highlightKey: Ref<string>
) {
  const drawingColumns = ref([
    {
      type: "expand",
      slot: "expand"
    },
    {
      label: "图号",
      prop: "draw_no",
      align: "center",
      headerAlign: "center",
      sortable: true, //是排序
      //以下为行修改
      cellRenderer: ({ row, index }) => {
        const editable = editMap.value[index]?.editable;
        if (editable) {
          return h(ElInput, {
            modelValue: row.draw_no,
            type: "textarea", //将单行输入框，改成多行文本域，就能显示单元全内容
            autosize: true, //依据内容，高度尺寸自适应
            resize: "none", //用户不能用鼠标拉大/拉小输入框
            "onUpdate:modelValue": val => {
              row.draw_no = val;
            }
          });
        } else {
          ///搜索结果，高亮
          return highLightRender(row.draw_no, highlightKey);
        }
      }
    },
    {
      label: "替代号",
      prop: "repl_no",
      align: "center",
      headerAlign: "center",
      //以下为行修改
      cellRenderer: ({ row, index }) => {
        const editable = editMap.value[index]?.editable;
        if (editable) {
          return h(ElInput, {
            modelValue: row.repl_no,
            type: "textarea", //将单行输入框，改成多行文本域，就能显示单元全内容
            autosize: true, //依据内容，高度尺寸自适应
            resize: "none", //用户不能用鼠标拉大/拉小输入框
            "onUpdate:modelValue": val => {
              row.repl_no = val;
            }
          });
        } else {
          ///搜索结果，高亮
          return highLightRender(row.repl_no, highlightKey);
        }
      }
    },
    {
      label: "零件名称",
      prop: "part_name",
      align: "center",
      headerAlign: "center",
      //以下为行修改
      cellRenderer: ({ row, index }) => {
        const editable = editMap.value[index]?.editable;
        if (editable) {
          return h(ElInput, {
            modelValue: row.part_name,
            type: "textarea", //将单行输入框，改成多行文本域，就能显示单元全内容
            autosize: true, //依据内容，高度尺寸自适应
            resize: "none", //用户不能用鼠标拉大/拉小输入框
            "onUpdate:modelValue": val => {
              row.part_name = val;
            }
          });
        } else {
          ///搜索结果，高亮
          return highLightRender(row.part_name, highlightKey);
        }
      }
    },
    {
      label: "材料",
      prop: "material",
      align: "center",
      headerAlign: "center",
      width: ColWidth.S3,
      //以下为行修改
      cellRenderer: ({ row, index }) => {
        const editable = editMap.value[index]?.editable;
        if (editable) {
          return h(ElInput, {
            modelValue: row.serial_no,
            type: "textarea", //将单行输入框，改成多行文本域，就能显示单元全内容
            autosize: true, //依据内容，高度尺寸自适应
            resize: "none", //用户不能用鼠标拉大/拉小输入框
            "onUpdate:modelValue": val => {
              row.serial_no = val;
            }
          });
        } else {
          ///搜索结果，高亮
          return highLightRender(row.serial_no, highlightKey);
        }
      }
    },
    {
      label: "材料规格",
      prop: "spec",
      align: "center",
      headerAlign: "center",
      width: ColWidth.S3,
      //以下为行修改
      cellRenderer: ({ row, index }) => {
        const editable = editMap.value[index]?.editable;
        if (editable) {
          return h(ElInput, {
            modelValue: row.spec,
            type: "textarea", //将单行输入框，改成多行文本域，就能显示单元全内容
            autosize: true, //依据内容，高度尺寸自适应
            resize: "none", //用户不能用鼠标拉大/拉小输入框
            "onUpdate:modelValue": val => {
              row.spec = val;
            }
          });
        } else {
          ///搜索结果，高亮
          return highLightRender(row.spec, highlightKey);
        }
      }
    }
  ]);
  return { drawingColumns };
}

/////固定属性主表行列：（包含修改行、排序列）
// 表格列配置（抽离到 TS 文件）
// 编辑行的类型（你自己的结构）
export function processColumnsConfig(
  procEditMap: Ref<any>,
  highlightKey: Ref<string>
) {
  const processColumns = ref([
    {
      label: "序号",
      prop: "proc_idx",
      align: "center",
      headerAlign: "center",
      //sortable: true, //是排序
      width: ColWidth.S1,
      //以下为行修改
      cellRenderer: ({ row, index, $parentIndex }) => {
        const editable = procEditMap.value[$parentIndex]?.[index]?.editable;
        if (editable) {
          return h(ElInput, {
            modelValue: row.proc_idx,
            type: "textarea", //将单行输入框，改成多行文本域，就能显示单元全内容
            //autosize: true, //依据内容，高度尺寸自适应
            resize: "none", //用户不能用鼠标拉大/拉小输入框
            "onUpdate:modelValue": val => {
              row.proc_idx = Number(val);
            }
          });
        } else {
          ///搜索结果，高亮
          return highLightRender(row.proc_idx.toString(), highlightKey);
        }
      }
    },
    {
      label: "工序",
      prop: "procedure",
      align: "center",
      headerAlign: "center",
      width: ColWidth.S3,
      //以下为行修改
      cellRenderer: ({ row, index, $parentIndex }) => {
        const editable = procEditMap[$parentIndex]?.[index]?.editable;
        if (editable) {
          return h(ElInput, {
            modelValue: row.procedure,
            type: "textarea", //将单行输入框，改成多行文本域，就能显示单元全内容
            autosize: true, //依据内容，高度尺寸自适应
            resize: "none", //用户不能用鼠标拉大/拉小输入框
            "onUpdate:modelValue": val => {
              row.procedure = val;
            }
          });
        } else {
          ///搜索结果，高亮
          return highLightRender(row.procedure, highlightKey);
        }
      }
    },
    {
      label: "工序内容",
      prop: "proc_content",
      align: "center",
      headerAlign: "center",
      //以下为行修改
      cellRenderer: ({ row, index, $parentIndex }) => {
        const editable = procEditMap[$parentIndex]?.[index]?.editable;
        if (editable) {
          return h(ElInput, {
            modelValue: row.proc_content,
            type: "textarea", //将单行输入框，改成多行文本域，就能显示单元全内容
            autosize: true, //依据内容，高度尺寸自适应
            resize: "none", //用户不能用鼠标拉大/拉小输入框
            "onUpdate:modelValue": val => {
              row.proc_content = val;
            }
          });
        } else {
          ///搜索结果，高亮
          return highLightRender(row.proc_content, highlightKey);
        }
      }
    },
    {
      label: "辅助工时",
      prop: "aux_manhr",
      align: "center",
      headerAlign: "center",
      width: ColWidth.S3,
      //以下为行修改
      cellRenderer: ({ row, index, $parentIndex }) => {
        const editable = procEditMap[$parentIndex]?.[index]?.editable;
        if (editable) {
          return h(ElInput, {
            modelValue: row.aux_manhr,
            type: "textarea", //将单行输入框，改成多行文本域，就能显示单元全内容
            autosize: true, //依据内容，高度尺寸自适应
            resize: "none", //用户不能用鼠标拉大/拉小输入框
            "onUpdate:modelValue": val => {
              row.aux_manhr = Number(val);
            }
          });
        } else {
          ///搜索结果，高亮
          return highLightRender(row.aux_manhr.toString(), highlightKey);
        }
      }
    },
    {
      label: "单件工时",
      prop: "manhr_per_unit",
      align: "center",
      headerAlign: "center",
      width: ColWidth.S3,
      //以下为行修改
      cellRenderer: ({ row, index, $parentIndex }) => {
        const editable = procEditMap[$parentIndex]?.[index]?.editable;
        if (editable) {
          return h(ElInput, {
            modelValue: row.manhr_per_unit,
            type: "textarea", //将单行输入框，改成多行文本域，就能显示单元全内容
            autosize: true, //依据内容，高度尺寸自适应
            resize: "none", //用户不能用鼠标拉大/拉小输入框
            "onUpdate:modelValue": val => {
              row.manhr_per_unit = Number(val);
            }
          });
        } else {
          ///搜索结果，高亮
          return highLightRender(row.manhr_per_unit.toString(), highlightKey);
        }
      }
    }
  ]);
  return { processColumns };
}

///////////////一级右键菜单////////////////////////
/**
 * row 行右键基础菜单 编辑、保存、取消编辑
 * rowKeyWord: 关键参数，比如prod_id
 * dataOfTable: 表格数据
 */
// 右键菜单相关//////////////////////
export function drawingContexMenuConfig(
  rowKeyWord: string,
  dataOfTable: Ref<any[]>
  //loading: any
) {
  const drawingContextMenu = ref({
    show: false,
    left: 0,
    top: 0,
    currentRow: null as any,
    currentIndex: -1
  });
  //关闭菜单
  const closeDrawingContextMenu = () => {
    drawingContextMenu.value.show = false;
  };
  //打开菜单（通用，支持自定义 findIndex）
  const handleDrawingRowContextmenu = (
    row: any,
    event: MouseEvent,
    tableDataCurrent = dataOfTable.value,
    rowKey = rowKeyWord
  ) => {
    event.preventDefault(); // 禁止浏览器默认右键

    //const index = 数组.findIndex( 找和右键行prod_id一样的那一项 )
    const index =
      tableDataCurrent.findIndex(item => item[rowKey] === row[rowKey]) ?? -1;
    drawingContextMenu.value = {
      show: true,
      left: event.clientX,
      top: event.clientY,
      currentRow: row,
      currentIndex: index
    };
    // 点击页面其他地方关闭
    document.body.addEventListener("click", closeDrawingContextMenu, {
      once: true
    });
  };
  // 编辑状态映射表：key为索引，value包含 editable 状态
  const editDrawingMap = ref<
    Record<number, Partial<DrawItem> & { editable?: boolean }>
  >({});
  const processCurrentRow = ref<ProcInfo[]>([]);
  // 保存到后端
  const onDrawingSave = async (index: number) => {
    const row = detaildrawList.value[index];
    if (!row) return;

    // 分离出 process，只提交绘图信息
    const { process } = row;
    processCurrentRow.value = { ...process };
    //const { ...drawInfo } = row;
    try {
      if (!row.draw_id) {
        // 新增逻辑
        // await addRowDecorPartInfo(row);
        ElMessage.success("新增行保存成功 ✅");
      } else {
        // 修改逻辑
        // await updateDrawingInfo(drawInfo.prod_id!, drawInfo);
        ElMessage.success("修改保存成功 ✅");
      }

      // 退出编辑状态
      editDrawingMap.value[index].editable = false;
    } catch (err) {
      console.error("保存失败", err);
      ElMessage.error("保存失败 ❌");
    }
  };

  // 编辑
  const onDrawingEdit = (row: DrawItem, index: number) => {
    editDrawingMap.value[index] = { ...row, editable: true };
  };
  // 取消
  const onDrawingCancel = (index: number) => {
    if (!editDrawingMap.value[index]) return;
    editDrawingMap.value[index].editable = false;
    // 移除临时属性，恢复原状（如果需要完全回滚数据，这里需要更深拷贝或重新赋值）
  };
  // --- 一级右键菜单逻辑 ---
  const ctxDrawingEdit = (row: DrawItem) => {
    const { currentIndex } = drawingContextMenu.value;
    if (currentIndex !== undefined) onDrawingEdit(row, currentIndex);
    closeDrawingContextMenu();
  };

  const ctxDrawingSave = () => {
    const { currentIndex } = drawingContextMenu.value;
    if (currentIndex !== undefined) onDrawingSave(currentIndex);
    closeDrawingContextMenu();
  };

  const ctxDrawingCancel = () => {
    const { currentIndex } = drawingContextMenu.value;
    if (currentIndex !== undefined) onDrawingCancel(currentIndex);
    closeDrawingContextMenu();
  };
  return {
    onDrawingEdit,
    onDrawingSave,
    onDrawingCancel,
    ctxDrawingEdit,
    ctxDrawingSave,
    ctxDrawingCancel,
    drawingContextMenu,
    handleDrawingRowContextmenu,
    editDrawingMap,
    closeDrawingContextMenu,
    processCurrentRow
  };
}

/**
 * 【修复完整版】工序展开行 右键菜单配置
 * 支持：父行索引 + 子行索引 二维定位 editProcessMap
 */
export function processContexMenuConfig() {
  // 右键菜单状态
  const processContextMenu = ref({
    show: false,
    left: 0,
    top: 0,
    currentRow: null,
    parentIndex: -1, // 主表行索引（必须）
    childIndex: -1 // 展开行子索引（必须，修复点）
  });

  // 关闭工序右键菜单
  const closeProcessContextMenu = () => {
    processContextMenu.value.show = false;
    processContextMenu.value.currentRow = null;
    processContextMenu.value.parentIndex = -1;
    processContextMenu.value.childIndex = -1;
  };

  // 【核心修复】工序行右键触发（接收 父索引 + 子索引）
  const handleProcessRowContextmenu = (
    row: any,
    event: MouseEvent,
    parentIndex: number,
    childIndex: number
  ) => {
    event.preventDefault();
    event.stopPropagation();

    // 赋值菜单数据
    processContextMenu.value.show = true;
    processContextMenu.value.left = event.clientX;
    processContextMenu.value.top = event.clientY;
    processContextMenu.value.currentRow = row;
    processContextMenu.value.parentIndex = parentIndex;
    processContextMenu.value.childIndex = childIndex; // 关键修复
  };
  // 编辑状态映射表：key为索引，value包含 editable 状态
  const editProcessMap = ref<
    Record<number, Record<number, { editable: boolean }>>
  >({});
  // 编辑
  const onProcessEdit = (
    row: ProcInfo,
    parentIndex: number,
    childIndex: number
  ) => {
    // 父索引不存在先初始化
    if (!editProcessMap.value[parentIndex]) {
      editProcessMap.value[parentIndex] = {};
    }
    editProcessMap.value[parentIndex][childIndex] = { editable: true };
  };
  // 保存到后端
  const onProcessSave = async (parentIndex: number, childIndex: number) => {
    const procRow = detaildrawList.value[parentIndex]?.process?.[childIndex];
    if (!procRow) return;

    // 分离出 process，只提交绘图信息
    //const { ...drawInfo } = row;
    //const { ...drawInfo } = row;
    try {
      if (!procRow.proc_id) {
        // 新增逻辑
        // await addRowDecorPartInfo(row);
        ElMessage.success("新增行保存成功 ✅");
      } else {
        // 修改逻辑
        //await updateProcessInfo(procRow.proc_id, procRow);
        ElMessage.success("修改保存成功 ✅");
      }
      // 退出编辑
      if (editProcessMap.value[parentIndex]?.[childIndex]) {
        editProcessMap.value[parentIndex][childIndex].editable = false;
      }
    } catch (err) {
      console.error("保存失败", err);
      ElMessage.error("保存失败 ❌");
    }
  };

  // 取消
  const onProcessCancel = (parentIndex: number, childIndex: number) => {
    if (editProcessMap.value[parentIndex]?.[childIndex]) {
      editProcessMap.value[parentIndex][childIndex].editable = false;
    }
  };

  // 【核心修复】右键菜单 → 编辑（二维索引设置 editable: true）
  const ctxProcessEdit = (
    row: any,
    parentIndex: number,
    childIndex: number,
    editProcessMap: any
  ) => {
    console.log("编辑参数", parentIndex, childIndex, editProcessMap);
    if (!row || parentIndex === -1 || childIndex === -1) return;

    // 确保二维结构存在
    if (!editProcessMap.value[parentIndex]) {
      editProcessMap.value[parentIndex] = {};
    }
    // 关键：标记当前行为可编辑状态
    editProcessMap.value[parentIndex][childIndex] = {
      editable: true,
      originData: { ...row }
    };
    //console.log("编辑参数2222", parentIndex, childIndex, editProcessMap);
    // 编辑后关闭菜单
    closeProcessContextMenu();
  };

  // 右键菜单 → 取消编辑（还原数据）
  const ctxProcessCancel = (
    parentIndex: number,
    childIndex: number,
    editProcessMap: any,
    processListRef: any
  ) => {
    if (parentIndex === -1 || childIndex === -1) return;

    const editItem = editProcessMap.value[parentIndex]?.[childIndex];
    if (editItem?.editable && editItem?.originData) {
      // 还原数据
      processListRef.value[childIndex] = { ...editItem.originData };
      // 关闭编辑态
      editProcessMap.value[parentIndex][childIndex].editable = false;
    }

    closeProcessContextMenu();
  };

  // 右键菜单 → 保存编辑
  const ctxProcessSave = (
    parentIndex: number,
    childIndex: number,
    editProcessMap: any
  ) => {
    if (parentIndex === -1 || childIndex === -1) return;

    const editItem = editProcessMap.value[parentIndex]?.[childIndex];
    if (editItem?.editable) {
      editProcessMap.value[parentIndex][childIndex].editable = false;
    }

    closeProcessContextMenu();
    // 这里可加接口保存逻辑
  };

  return {
    processContextMenu,
    handleProcessRowContextmenu,
    closeProcessContextMenu,
    editProcessMap,
    onProcessEdit,
    onProcessSave,
    onProcessCancel,
    ctxProcessEdit,
    ctxProcessCancel,
    ctxProcessSave
  };
}
