<script setup lang="ts">
import { ref, reactive } from "vue";
import { ElMessage } from "element-plus";
defineOptions({
  // name 作为一种规范最好必须写上并且和路由的name保持一致
  name: "Draw_Proce_eltable"
});

// 主列表类型
interface TableItem {
  id: number;
  name: string;
  code: string;
  status: string;
  children: ChildItem[];
}

// 展开行子项类型
interface ChildItem {
  childName: string;
  childNum: number;
}

// 模拟初始数据
const tableData = ref<TableItem[]>([
  {
    id: 1,
    name: "产品A",
    code: "P001",
    status: "1",
    children: [
      { childName: "配件1", childNum: 10 },
      { childName: "配件2", childNum: 20 }
    ]
  },
  {
    id: 2,
    name: "产品B",
    code: "P002",
    status: "0",
    children: [{ childName: "辅料1", childNum: 5 }]
  }
]);

// 主表格编辑状态（100% 无报错）
const editMap = ref<
  Record<number | string, { editable: boolean; origin?: TableItem } | undefined>
>({});

// 子表格编辑状态
const childEditMap = ref<
  Record<string, { editable: boolean; origin?: ChildItem } | undefined>
>({});
// ========== 主表格编辑 ==========
// 开启编辑
const openEdit = (index: number) => {
  // 备份原始数据
  editMap.value[index] = {
    editable: true,
    origin: JSON.parse(JSON.stringify(tableData.value[index]))
  };
};

// 保存编辑
const saveEdit = (index: number) => {
  if (editMap.value[index]) {
    editMap.value[index].editable = false;
  }
  ElMessage.success("保存成功");
};

// 取消编辑，数据回滚
const cancelEdit = (index: number) => {
  const info = editMap.value[index];
  if (info?.origin) {
    tableData.value[index] = info.origin;
  }
  if (editMap.value[index]) {
    editMap.value[index].editable = false;
  }
};

// 新增主表行
const addNewRow = () => {
  const newId = Math.max(...tableData.value.map(v => v.id), 0) + 1;
  tableData.value.push({
    id: newId,
    name: "",
    code: "",
    status: "1",
    children: []
  });
};

// ========== 展开行子项编辑 ==========
const openChildEdit = (parentId: number, childIdx: number) => {
  const key = `${parentId}-${childIdx}`;
  // 找到父行
  const parentRow = tableData.value[parentId]; //.find(item => item.id === parentId);
  if (!parentRow) return;
  // 备份
  childEditMap.value[key] = {
    editable: true,
    origin: JSON.parse(JSON.stringify(parentRow.children[childIdx]))
  };
};

const saveChildEdit = (parentId: number, childIdx: number) => {
  const key = `${parentId}-${childIdx}`;
  if (childEditMap.value[key]) {
    childEditMap.value[key].editable = false;
  }
  ElMessage.success("子项保存成功");
};

const cancelChildEdit = (parentId: number, childIdx: number) => {
  const key = `${parentId}-${childIdx}`;
  const old = childEditMap.value[key];
  if (!old) return;
  const parentRow = tableData.value[parentId]; //.find(item => item.id === parentId);
  if (parentRow) {
    parentRow.children[childIdx] = old.origin;
  }
  if (childEditMap.value[key]) {
    childEditMap.value[key].editable = false;
  }
};
</script>

<template>
  <el-card>
    <!-- 新增按钮 -->
    <el-button type="primary" @click="addNewRow" class="mb-3">
      新增数据
    </el-button>

    <!-- 主表格 -->
    <el-table :data="tableData" border row-key="id" style="width: 100%">
      <!-- 展开列 -->
      <el-table-column type="expand">
        <template #default="{ row, $index: parentIndex }">
          <div class="p-3">
            <h4 class="mb-2">子项明细（可编辑）</h4>
            <el-table :data="row.children" border size="small">
              <el-table-column prop="childName" label="子项名称">
                <template #default="{ row: childRow, $index }">
                  <el-input
                    v-if="childEditMap[`${parentIndex}-${$index}`]?.editable"
                    v-model="childRow.childName"
                    size="small"
                  />
                  <span v-else>{{ childRow.childName }}</span>
                </template>
              </el-table-column>
              <el-table-column prop="childNum" label="数量">
                <template #default="{ row: childRow, $index }">
                  <el-input
                    v-if="childEditMap[`${parentIndex}-${$index}`]?.editable"
                    v-model.number="childRow.childNum"
                    size="small"
                  />
                  <span v-else>{{ childRow.childNum }}</span>
                </template>
              </el-table-column>
              <el-table-column label="操作" width="160">
                <template #default="{ row: childRow, $index }">
                  <template
                    v-if="!childEditMap[`${parentIndex}-${$index}`]?.editable"
                  >
                    <el-button
                      size="small"
                      text
                      type="primary"
                      @click="openChildEdit(parentIndex, $index)"
                    >
                      编辑
                    </el-button>
                  </template>
                  <template v-else>
                    <el-button
                      size="small"
                      text
                      type="success"
                      @click="saveChildEdit(parentIndex, $index)"
                    >
                      保存
                    </el-button>
                    <el-button
                      size="small"
                      text
                      @click="cancelChildEdit(parentIndex, $index)"
                    >
                      取消
                    </el-button>
                  </template>
                </template>
              </el-table-column>
            </el-table>
          </div>
        </template>
      </el-table-column>

      <!-- 主表普通列 -->
      <el-table-column prop="name" label="名称">
        <template #default="{ row, $index }">
          <el-input
            v-if="editMap[$index]?.editable"
            v-model="row.name"
            size="small"
          />
          <span v-else>{{ row.name }}</span>
        </template>
      </el-table-column>

      <el-table-column prop="code" label="编码">
        <template #default="{ row, $index }">
          <el-input
            v-if="editMap[$index]?.editable"
            v-model="row.code"
            size="small"
          />
          <span v-else>{{ row.code }}</span>
        </template>
      </el-table-column>

      <el-table-column prop="status" label="状态">
        <template #default="{ row, $index }">
          <el-select
            v-if="editMap[$index]?.editable"
            v-model="row.status"
            size="small"
          >
            <el-option label="启用" value="1" />
            <el-option label="禁用" value="0" />
          </el-select>
          <span v-else>{{ row.status === "1" ? "启用" : "禁用" }}</span>
        </template>
      </el-table-column>

      <!-- 主表操作 -->
      <el-table-column label="操作" width="180">
        <template #default="{ row, $index }">
          <template v-if="!editMap[$index]?.editable">
            <el-button
              size="small"
              type="primary"
              text
              @click="openEdit($index)"
            >
              编辑
            </el-button>
          </template>
          <template v-else>
            <el-button
              size="small"
              type="success"
              text
              @click="saveEdit($index)"
            >
              保存
            </el-button>
            <el-button size="small" text @click="cancelEdit($index)">
              取消
            </el-button>
          </template>
        </template>
      </el-table-column>
    </el-table>
  </el-card>
</template>

<style scoped>
:deep(.el-tabs__nav-wrap)::after {
  height: 1px;
}

:deep(.el-tabs__header) {
  margin-top: 10px;
}

:deep(.el-alert__title) {
  font-size: 15px;
}

:deep(.el-tabs__nav-next),
:deep(.el-tabs__nav-prev) {
  font-size: 16px;
  color: var(--el-text-color-primary);
}

:deep(.el-tabs__nav-next.is-disabled),
:deep(.el-tabs__nav-prev.is-disabled) {
  opacity: 0.5;
}
</style>
