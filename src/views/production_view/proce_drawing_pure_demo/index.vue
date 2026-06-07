<script setup lang="ts">
import { ref, onMounted, onUnmounted, reactive } from "vue";
import { ElMessage } from "element-plus";
defineOptions({
  // name 作为一种规范最好必须写上并且和路由的name保持一致
  name: "Draw_Proce_pure"
});
import {
  drawingContexMenuConfig,
  drawingColumnsConfig,
  processContexMenuConfig,
  processColumnsConfig
} from "../data/formTool";
import { detaildrawList } from "../data/data";
import { parseArgs } from "node:util";
// 高亮关键词
const highlightKey = ref("");
////引入一级图纸行右健菜单，行编辑
const {
  drawingContextMenu,
  onDrawingEdit,
  onDrawingSave,
  onDrawingCancel,
  ctxDrawingEdit,
  ctxDrawingSave,
  ctxDrawingCancel,
  handleDrawingRowContextmenu,
  editDrawingMap,
  closeDrawingContextMenu,
  processCurrentRow
} = drawingContexMenuConfig("draw_id", detaildrawList);

/////引入二级工艺行右健菜单，行编辑
const {
  onProcessEdit,
  onProcessSave,
  onProcessCancel,
  ctxProcessEdit,
  ctxProcessSave,
  ctxProcessCancel,
  processContextMenu,
  handleProcessRowContextmenu,
  editProcessMap,
  closeProcessContextMenu
} = processContexMenuConfig();
// --- 表格列配置 ---
// 使用 drawingColumnsConfig 生成列定义，传入 editMap 以支持响应式编辑状态
const { drawingColumns } = drawingColumnsConfig(editDrawingMap, highlightKey);
// 使用 processColumnsConfig 生成列定义，传入 editMap 以支持响应式编辑状态
const { processColumns } = processColumnsConfig(editProcessMap, highlightKey);
//////////////////////
/*
//////////////////
onMounted(() => {
  // 点击空白关闭菜单
  document.addEventListener("click", e => {
    if ((e as MouseEvent).button !== 2) {
      closeDrawingContextMenu();
      closeProcessContextMenu();
    }
  });

  // 只在非表格区域阻止默认右键，不影响子表格
  document.addEventListener("contextmenu", e => {
    const target = e.target as HTMLElement;
    // 只要点在 pure-table 内部，就不阻止默认，让 row-contextmenu 正常触发
    if (!target.closest(".pure-table")) {
      e.preventDefault();
    }
  });
});

onUnmounted(() => {
  document.removeEventListener("click", () => {});
  document.removeEventListener("contextmenu", () => {});
});
*/

/////////////////////
</script>

<template>
  <el-card>
    <!-- 图号表格区域 -->
    <div class="drawing-header">
      <pure-table
        border
        row-key="draw_id"
        align-whole="center"
        height="100%"
        :data="detaildrawList"
        :columns="drawingColumns"
        :header-cell-style="{ background: '#f5f7fa', color: '#606266' }"
        @row-contextmenu="
          (row, column, event, ...args) => {
            console.log(
              '主表全部参数:[row,col,event]',
              row,
              column,
              event,
              args
            );
            handleDrawingRowContextmenu(row, event);
          }
        "
      >
        <!-- 操作列插槽 -->
        <template #operation="{ row, index }">
          <el-button
            v-if="!editDrawingMap[index]?.editable"
            class="reset-margin"
            link
            type="primary"
            @click="onDrawingEdit(row, index)"
          >
            修改
          </el-button>
          <div v-else>
            <el-button
              class="reset-margin"
              link
              type="primary"
              @click="onDrawingSave(index)"
            >
              保存
            </el-button>
            <el-button
              class="reset-margin"
              link
              @click="onDrawingCancel(index)"
            >
              取消
            </el-button>
          </div>
        </template>

        <!-- 展开行：显示工序 -->
        <template #expand="{ row, $index: parentIndex }">
          <div class="m-4">
            <h3 class="process-title">
              {{ row.part_name + parentIndex }}
              生产工序
            </h3>
            <pure-table
              :data="row.process"
              :columns="processColumns"
              border
              size="small"
              @row-contextmenu="
                (row, column, event, ...args) => {
                  /*
                  // 向上查找当前点击行DOM
                  const tr = (event.target as HTMLElement).closest(
                    ':deep(.pure-table__row)'
                  );
                  if (!tr) return;
                  // 获取所有同级tr，计算下标
                  const trArr = Array.from(tr.parentElement.children);
                  const childIdx = trArr.indexOf(tr);
                  */
                  console.log(
                    '全部参数:[row,col,event,...]',
                    row,
                    column,
                    event,
                    args
                  );
                  //console.log('子行索引', ChildItem, '父行索引', parentIndex);
                  handleProcessRowContextmenu(
                    row,
                    event,
                    parentIndex,
                    row.$index
                    //scope.$index,
                    //scope.row.process
                  );
                }
              "
            >
              <!-- 操作列插槽 -->
              <template #operation="{ childRow, $index }">
                <h3 class="Test-title">
                  {{ "当前行号：" + $index }}
                </h3>
                <el-button
                  v-if="!editProcessMap[parentIndex]?.[$index]?.editable"
                  class="reset-margin"
                  link
                  type="primary"
                  @click="onProcessEdit(childRow, parentIndex, $index)"
                >
                  修改
                </el-button>
                <div v-else>
                  <el-button
                    class="reset-margin"
                    link
                    type="primary"
                    @click="onProcessSave(parentIndex, $index)"
                  >
                    保存
                  </el-button>
                  <el-button
                    class="reset-margin"
                    link
                    @click="onProcessCancel(parentIndex, $index)"
                  >
                    取消
                  </el-button>
                </div>
              </template>
            </pure-table>
          </div>
        </template>
      </pure-table>
    </div>
  </el-card>
  <!-- 自定义一级右键菜单 -->
  <div
    v-if="drawingContextMenu.show"
    class="context-menu"
    :style="{
      left: drawingContextMenu.left + 'px',
      top: drawingContextMenu.top + 'px',
      zIndex: 9999
    }"
  >
    <div
      class="context-item"
      @click="ctxDrawingEdit(drawingContextMenu.currentRow)"
    >
      编辑
    </div>
    <div class="context-item" @click="ctxDrawingSave()">保存</div>
    <div class="context-item" @click="ctxDrawingCancel()">取消</div>
  </div>
  <!-- 工序二级右键菜单 -->
  <div
    v-if="processContextMenu.show"
    class="context-menu"
    :style="{
      left: processContextMenu.left + 'px',
      top: processContextMenu.top + 'px',
      zIndex: 9999
    }"
  >
    <div
      class="context-item"
      @click="
        ctxProcessEdit(
          processContextMenu.currentRow,
          processContextMenu.parentIndex,
          processContextMenu.childIndex,
          editProcessMap
        )
      "
    >
      编辑
    </div>
    <div
      class="context-item"
      @click="
        ctxProcessSave(
          processContextMenu.parentIndex,
          processContextMenu.childIndex,
          editProcessMap
        )
      "
    >
      保存
    </div>
    <div
      class="context-item"
      @click="
        ctxProcessCancel(
          processContextMenu.parentIndex,
          processContextMenu.childIndex,
          editProcessMap,
          processContextMenu.currentRow
        )
      "
    >
      取消
    </div>
  </div>
</template>

<style scoped>
/* 1. 最外层：占满视口高度，flex 垂直 */
.detail-page {
  height: calc(100vh - var(--navbar-height, 50px)); /* 适配布局，减掉顶部导航 */
  display: flex;
  flex-direction: column;
  padding: 10px;
}

/* 卡片：继承高度，flex 垂直 */
.full-height-card {
  flex: 1;
  display: flex;
  flex-direction: column;
  overflow: hidden;
}
/* 顶部信息：固定高度，不压缩 */
.detail-header {
  flex-shrink: 0;
  display: flex;
  justify-content: center;
  align-items: center;
  width: 100%;
}

/* 表格外层：flex:1 撑满剩余高度，内部滚动 */
.drawing-wrapper {
  flex: 1;
  display: flex;
  flex-direction: column;
  overflow: hidden;
}

/* pure-table 容器：占满 wrapper 高度 */
.drawing-wrapper > :deep(.pure-table) {
  flex: 1;
  overflow: hidden;
}

/* 底部按钮区：固定高度，不压缩 */
.table-footer {
  flex-shrink: 0;
  margin-top: 10px;
  text-align: right;
}

/* 强制顶部表格样式 */
:deep(.detail-header .pure-table) {
  height: auto !important;
}

:deep(.detail-header .pure-table tbody td) {
  white-space: normal !important;
  word-break: break-all !important;
  padding: 10px 8px !important;
  line-height: 1.5 !important;
  font-weight: bold;
  /* 加粗字体 */
}

/* 工序标题样式 */
.process-title {
  text-align: left;
  margin: 0 0 12px 12px;
  font-size: 16px;
  font-weight: 500;
  color: #303133;
}

/* 右键菜单样式 */
.context-menu {
  position: fixed;
  z-index: 9999;
  background: #fff;
  border: 1px solid #eee;
  border-radius: 4px;
  box-shadow: 0 2px 12px rgba(0, 0, 0, 0.15);
  padding: 5px 0;
  min-width: 100px;
}

.context-item {
  padding: 8px 16px;
  cursor: pointer;
  font-size: 14px;
  color: #606266;
  transition: all 0.2s;
}

.context-item:hover {
  background: #ecf5ff;
  color: #409eff;
}

/* 表格底部按钮区 */
.table-footer {
  margin-top: 10px;
  text-align: right;
}
/*//////////////// */
/* 让编辑状态的单元格自动换行，其显示效果和普通状态一致（不出现输入框） */
:deep(.el-table__cell) {
  white-space: normal !important;
  word-break: break-word !important;
  height: auto !important;
}

/* 让编辑态 textarea 完全伪装成普通文本 */
:deep(.el-textarea__inner) {
  border: none !important;
  box-shadow: none !important;
  background: transparent !important;
  padding: 0 !important;
  margin: 0 !important;
  line-height: 1.6 !important;
  white-space: pre-wrap !important;
  word-break: break-word !important;
  overflow: hidden !important;
  resize: none !important;
}

:deep(.el-textarea) {
  width: 100% !important;
}
</style>
