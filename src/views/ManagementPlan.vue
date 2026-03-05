<template>
  <div class="management-plan">
    <!-- 页面标题 -->
    <h1 class="page-title">管理实施方案</h1>
    
    <!-- 筛选器 -->
    <div class="filter-container">
      <div class="filter-row">
        <div class="filter-item">
          <label class="filter-label">单位：</label>
          <select class="filter-select" v-model="selectedUnit">
            <option value="运控中心">运控中心</option>
            <option value="飞管部">飞管部</option>
            <option value="第一航管公司">第一航管公司</option>
            <option value="第二航管公司">第二航管公司</option>
            <option value="公管分公司">公管分公司</option>
            <option value="巡督大队">巡督大队</option>
            <option value="商业部">商业部</option>
            <option value="安检">安检</option>
            <option value="消防">消防</option>
            <option value="动力分公司">动力分公司</option>
            <option value="航服分公司">航服分公司</option>
            <option value="白云信科">白云信科</option>
            <option value="地勤公司">地勤公司</option>
            <option value="空港快线公司">空港快线公司</option>
            <option value="商旅公司">商旅公司</option>
            <option value="空港设备公司">空港设备公司</option>
            <option value="航食科技公司">航食科技公司</option>
            <option value="广告公司">广告公司</option>
            <option value="机场通">机场通</option>
          </select>
        </div>
        <div class="filter-item">
          <label class="filter-label">项目名称：</label>
          <input type="text" class="filter-input" v-model="searchProjectName" placeholder="请输入项目名称">
        </div>
        <div class="filter-item">
          <label class="filter-label">指标监测结果：</label>
          <select class="filter-select" v-model="selectedMonitoringResult">
            <option value="">请选择</option>
            <option value="达标">达标</option>
            <option value="未达标">未达标</option>
            <option value="监测中">监测中</option>
          </select>
        </div>
        <div class="filter-actions">
          <button class="btn btn-primary" @click="showAddModal = true">新增</button>
          <button class="btn btn-primary" style="margin-left: 8px;">导出</button>
        </div>
      </div>
    </div>
    
    <!-- 数据表格 -->
    <div class="table-container">
      <div class="table-wrapper">
        <table class="table">
        <thead>
          <tr>
            <th>序号</th>
            <th>单位</th>
            <th>项目名称</th>
            <th>实施方式</th>
            <th>责任部门</th>
            <th>联系人</th>
            <th>类型</th>
            <th>开始时间</th>
            <th>完成时间</th>
            <th>实施具体地点</th>
            <th>项目方案概述</th>
            <th>项目进展</th>
            <th>项目方案论证方式</th>
            <th>能源/环境/碳排放指标</th>
            <th>指标计算方式</th>
            <th>指标监测结果</th>
            <th>支持文件</th>
            <th>备注</th>
            <th>操作</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="item in paginatedData" :key="item.id">
            <td>{{ item.id }}</td>
            <td>{{ item.unit }}</td>
            <td>{{ item.projectName }}</td>
            <td>{{ item.implementationMethod }}</td>
            <td>{{ item.responsibleDept }}</td>
            <td>{{ item.contactPerson }}</td>
            <td>{{ item.type }}</td>
            <td>{{ item.startDate }}</td>
            <td>{{ item.endDate }}</td>
            <td>{{ item.implementationEntity }}</td>
            <td>{{ item.projectOverview }}</td>
            <td>{{ item.projectProgress }}</td>
            <td>{{ item.verificationMethod }}</td>
            <td>{{ item.energyEnvironmentalIndicators }}</td>
            <td>{{ item.indicatorCalculationMethod }}</td>
            <td>{{ item.indicatorMonitoringResults }}</td>
            <td v-if="item.supportingDocuments">
              <span class="file-link" @click="previewFile(item.supportingDocuments)">{{ item.supportingDocuments }}</span>
            </td>
            <td v-else>-</td>
            <td>{{ item.remarks }}</td>
            <td>
              <button class="btn btn-secondary" @click="editItem(item)">编辑</button>
              <button class="btn btn-secondary" style="margin-left: 8px;" @click="editItem(item)">修改记录</button>
            </td>
          </tr>
        </tbody>
        </table>
      </div>
    </div>
    
    <!-- 分页 -->
    <div class="pagination">
      <span>显示 1-{{ Math.min(20, paginatedData.length) }} 条，共 {{ data.length }} 条</span>
      <button class="pagination-btn" :disabled="currentPage === 1" @click="currentPage--">上一页</button>
      <button v-for="page in totalPages" :key="page" class="pagination-btn" :class="{ active: currentPage === page }" @click="currentPage = page">{{ page }}</button>
      <button class="pagination-btn" :disabled="currentPage === totalPages" @click="currentPage++">下一页</button>
    </div>
    
    <!-- 新增/编辑弹窗 -->
    <div class="modal" v-if="showAddModal">
      <div class="modal-content" style="width: 90%; max-width: 1000px;">
        <div class="modal-header">
          <h3 class="modal-title">{{ isEditing ? '修改记录' : '新增管理实施方案' }}</h3>
          <button class="modal-close" @click="showAddModal = false">&times;</button>
        </div>
        <div class="modal-body">
          <div v-if="isEditing && modificationRecords.length > 0">
            <h4>修改记录列表</h4>
            <div class="record-list">
              <div class="record-header-row">
                <div class="record-header-cell date">修改时间</div>
                <div class="record-header-cell user">修改人</div>
                <div class="record-header-cell unit">单位</div>
                <div class="record-header-cell project">项目名称</div>
                <div class="record-header-cell method">实施方式</div>
                <div class="record-header-cell dept">责任部门</div>
                <div class="record-header-cell contact">联系人</div>
                <div class="record-header-cell type">类型</div>
                <div class="record-header-cell start">开始时间</div>
                <div class="record-header-cell end">完成时间</div>
                <div class="record-header-cell location">实施具体地点</div>
                <div class="record-header-cell overview">项目方案概述</div>
                <div class="record-header-cell progress">项目进展</div>
                <div class="record-header-cell verification">项目方案论证方式</div>
                <div class="record-header-cell indicators">能源/环境/碳排放指标</div>
                <div class="record-header-cell calculation">指标计算方式</div>
                <div class="record-header-cell results">指标监测结果</div>
                <div class="record-header-cell documents">支持文件</div>
                <div class="record-header-cell remarks">备注</div>
              </div>
              <div v-for="record in modificationRecords" :key="record.id" class="record-row">
                <div class="record-cell date">{{ record.date }}</div>
                <div class="record-cell user">{{ record.user }}</div>
                <div class="record-cell unit">{{ record.unit }}</div>
                <div class="record-cell project">{{ record.projectName }}</div>
                <div class="record-cell method">{{ record.implementationMethod }}</div>
                <div class="record-cell dept">{{ record.responsibleDept }}</div>
                <div class="record-cell contact">{{ record.contactPerson }}</div>
                <div class="record-cell type">{{ record.type }}</div>
                <div class="record-cell start">{{ record.startDate }}</div>
                <div class="record-cell end">{{ record.endDate }}</div>
                <div class="record-cell location">{{ record.implementationEntity }}</div>
                <div class="record-cell overview">{{ record.projectOverview }}</div>
                <div class="record-cell progress">{{ record.projectProgress }}</div>
                <div class="record-cell verification">{{ record.verificationMethod }}</div>
                <div class="record-cell indicators">{{ record.energyEnvironmentalIndicators }}</div>
                <div class="record-cell calculation">{{ record.indicatorCalculationMethod }}</div>
                <div class="record-cell results">{{ record.indicatorMonitoringResults }}</div>
                <div class="record-cell documents">{{ record.supportingDocuments }}</div>
                <div class="record-cell remarks">{{ record.remarks }}</div>
              </div>
            </div>
          </div>
          <div v-else-if="isEditing && modificationRecords.length === 0">
            <p>暂无修改记录</p>
          </div>
          <div v-else>
            <form @submit.prevent="submitForm">
              <div class="form-group">
                <label class="form-label"><span class="required">*</span> 单位</label>
                <select class="form-control" v-model="formData.unit" required>
                  <option value="运控中心">运控中心</option>
                  <option value="飞管部">飞管部</option>
                  <option value="第一航管公司">第一航管公司</option>
                  <option value="第二航管公司">第二航管公司</option>
                  <option value="公管分公司">公管分公司</option>
                  <option value="巡督大队">巡督大队</option>
                  <option value="商业部">商业部</option>
                  <option value="安检">安检</option>
                  <option value="消防">消防</option>
                  <option value="动力分公司">动力分公司</option>
                  <option value="航服分公司">航服分公司</option>
                  <option value="白云信科">白云信科</option>
                  <option value="地勤公司">地勤公司</option>
                  <option value="空港快线公司">空港快线公司</option>
                  <option value="商旅公司">商旅公司</option>
                  <option value="空港设备公司">空港设备公司</option>
                  <option value="航食科技公司">航食科技公司</option>
                  <option value="广告公司">广告公司</option>
                  <option value="机场通">机场通</option>
                </select>
              </div>
              <div class="form-group">
                <label class="form-label"><span class="required">*</span> 项目名称</label>
                <input type="text" class="form-control" v-model="formData.projectName" required>
              </div>
              <div class="form-group">
                <label class="form-label"><span class="required">*</span> 实施方式</label>
                <select class="form-control" v-model="formData.implementationMethod" required>
                  <option value="">请选择实施方式</option>
                  <option value="技术改造项目">技术改造项目</option>
                  <option value="管理提升方案">管理提升方案</option>
                </select>
              </div>
              <div class="form-group">
                <label class="form-label"><span class="required">*</span> 责任部门</label>
                <input type="text" class="form-control" v-model="formData.responsibleDept" required>
              </div>
              <div class="form-group">
                <label class="form-label"><span class="required">*</span> 联系人</label>
                <input type="text" class="form-control" v-model="formData.contactPerson" required>
              </div>
              <div class="form-group">
                <label class="form-label"><span class="required">*</span> 类型</label>
                <select class="form-control" v-model="formData.type" required>
                  <option value="">请选择类型</option>
                  <option value="能源">能源</option>
                  <option value="环境">环境</option>
                  <option value="碳排放">碳排放</option>
                </select>
              </div>
              <div class="form-group">
                <label class="form-label"><span class="required">*</span> 开始时间</label>
                <input type="date" class="form-control" v-model="formData.startDate" required>
              </div>
              <div class="form-group">
                <label class="form-label"><span class="required">*</span> 完成时间</label>
                <input type="date" class="form-control" v-model="formData.endDate" required>
              </div>
              <div class="form-group">
                <label class="form-label">实施具体地点</label>
                <input type="text" class="form-control" v-model="formData.implementationEntity" required>
              </div>
              <div class="form-group">
                <label class="form-label">项目方案概述</label>
                <textarea class="form-control" v-model="formData.projectOverview" rows="3" required></textarea>
              </div>
              <div class="form-group">
                <label class="form-label">项目进展</label>
                <textarea class="form-control" v-model="formData.projectProgress" rows="3" required></textarea>
              </div>
              <div class="form-group">
                <label class="form-label"><span class="required">*</span> 项目方案论证方式</label>
                <select class="form-control" v-model="formData.verificationMethod" required>
                  <option value="">请选择项目方案论证方式</option>
                  <option value="不需要">不需要</option>
                  <option value="专家评审">专家评审</option>
                  <option value="其他">其他</option>
                </select>
              </div>
              <div class="form-group">
                <label class="form-label"><span class="required">*</span> 能源/环境/碳排放指标</label>
                <input type="text" class="form-control" v-model="formData.energyEnvironmentalIndicators" required>
              </div>
              <div class="form-group">
                <label class="form-label"><span class="required">*</span> 指标计算方式</label>
                <input type="text" class="form-control" v-model="formData.indicatorCalculationMethod" required>
              </div>
              <div class="form-group">
                <label class="form-label"><span class="required">*</span> 指标监测结果</label>
                <select class="form-control" v-model="formData.indicatorMonitoringResults" required>
                  <option value="达标">达标</option>
                  <option value="未达标">未达标</option>
                  <option value="监测中">监测中</option>
                </select>
              </div>
              <div class="form-group">
                <label class="form-label">支持文件</label>
                <div class="file-upload">
                  <input type="file" class="file-input" id="fileInput" @change="handleFileUpload">
                  <label for="fileInput" class="file-label">
                    <span class="file-icon">📎</span>
                    <span class="file-text">{{ fileName || '点击上传文件' }}</span>
                  </label>
                </div>
                <input type="hidden" v-model="formData.supportingDocuments">
              </div>
              <div class="form-group">
                <label class="form-label">备注</label>
                <textarea class="form-control" v-model="formData.remarks" rows="3"></textarea>
              </div>
            </form>
          </div>
        </div>
        <div class="modal-footer">
          <button class="btn btn-secondary" @click="showAddModal = false">关闭</button>
          <button v-if="!isEditing" class="btn btn-primary" @click="submitForm">保存</button>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: 'ManagementPlan',
  data() {
    return {
      selectedUnit: '运控中心',
      searchProjectName: '',
      selectedMonitoringResult: '',
      showAddModal: false,
      isEditing: false,
      currentPage: 1,
      pageSize: 20,
      formData: {
        unit: '',
        projectName: '',
        implementationMethod: '',
        responsibleDept: '',
        contactPerson: '',
        type: '',
        startDate: '',
        endDate: '',
        implementationEntity: '',
        projectOverview: '',
        projectProgress: '',
        verificationMethod: '',
        energyEnvironmentalIndicators: '',
        indicatorCalculationMethod: '',
        indicatorMonitoringResults: '',
        supportingDocuments: '',
        remarks: ''
      },
      fileName: '',
      modificationRecords: [],
      currentItem: null,
      data: [
        {
          id: 1,
          unit: '运控中心',
          projectName: '运控中心新能源汽车采购项目',
          implementationMethod: '技术改造项目',
          responsibleDept: '运控中心',
          contactPerson: '张三',
          type: '能源',
          startDate: '2025.3.1',
          endDate: '2025.12.31',
          implementationEntity: '运控中心',
          projectOverview: '计划采购2辆新能源汽车，其中10辆纯电动车辆，10辆油电混合动力车辆，替换部分燃油车辆',
          projectProgress: '已完成采购工作',
          verificationMethod: '不需要',
          energyEnvironmentalIndicators: '替代大部分汽车燃油，预计年节省燃油XX吨',
          indicatorCalculationMethod: '按10年使用寿命，单车年节约燃油XX吨',
          indicatorMonitoringResults: '监测中',
          supportingDocuments: '<XX采购单>',
          remarks: ''
        },
        {
          id: 2,
          unit: '商业部',
          projectName: '餐饮收运可降解具推广',
          implementationMethod: '管理提升方案',
          responsibleDept: 'XX部门',
          contactPerson: '李四',
          type: '环境',
          startDate: '2025.11.1',
          endDate: '2026.12.31',
          implementationEntity: '航站楼/餐饮楼/机坪操作',
          projectOverview: '计划在三个航站楼餐饮商户推广可降解餐具，已与XX几个供应商达成采购协议，推广方式为统一采购。',
          projectProgress: '已完成初始培训',
          verificationMethod: '不需要',
          energyEnvironmentalIndicators: '餐饮收运可降解餐具使用100%',
          indicatorCalculationMethod: '以每日可降解餐具使用量/总餐具使用量计算，目标100%',
          indicatorMonitoringResults: '已完成初始培训',
          supportingDocuments: '具体实施方案详见<XX文件>',
          remarks: ''
        }
      ]
    }
  },
  computed: {
    filteredData() {
      let result = this.data;
      
      // 项目名称模糊搜索
      if (this.searchProjectName) {
        const searchTerm = this.searchProjectName.toLowerCase();
        result = result.filter(item => 
          item.projectName.toLowerCase().includes(searchTerm)
        );
      }
      
      // 指标监测结果筛选
      if (this.selectedMonitoringResult) {
        result = result.filter(item => 
          item.indicatorMonitoringResults === this.selectedMonitoringResult
        );
      }
      
      return result;
    },
    totalPages() {
      return Math.ceil(this.filteredData.length / this.pageSize);
    },
    paginatedData() {
      const startIndex = (this.currentPage - 1) * this.pageSize;
      const endIndex = startIndex + this.pageSize;
      return this.filteredData.slice(startIndex, endIndex);
    }
  },
  methods: {
    editItem(item) {
      this.isEditing = true;
      this.formData = { ...item };
      this.fileName = item.supportingDocuments || '';
      this.currentItem = item;
      // 模拟获取修改记录，实际项目中应该从后端获取
      this.modificationRecords = [
        {
          id: 1,
          date: '2026-02-28',
          user: '管理员',
          unit: item.unit,
          projectName: item.projectName,
          implementationMethod: item.implementationMethod,
          responsibleDept: item.responsibleDept,
          contactPerson: item.contactPerson,
          type: item.type,
          startDate: item.startDate,
          endDate: item.endDate,
          implementationEntity: item.implementationEntity,
          projectOverview: item.projectOverview,
          projectProgress: '已完成采购工作，正在进行车辆调试',
          verificationMethod: item.verificationMethod,
          energyEnvironmentalIndicators: item.energyEnvironmentalIndicators,
          indicatorCalculationMethod: item.indicatorCalculationMethod,
          indicatorMonitoringResults: '达标',
          supportingDocuments: item.supportingDocuments,
          remarks: item.remarks
        },
        {
          id: 2,
          date: '2026-02-27',
          user: '管理员',
          unit: item.unit,
          projectName: item.projectName,
          implementationMethod: item.implementationMethod,
          responsibleDept: item.responsibleDept,
          contactPerson: item.contactPerson,
          type: item.type,
          startDate: item.startDate,
          endDate: item.endDate,
          implementationEntity: item.implementationEntity,
          projectOverview: item.projectOverview,
          projectProgress: '正在进行采购工作',
          verificationMethod: item.verificationMethod,
          energyEnvironmentalIndicators: item.energyEnvironmentalIndicators,
          indicatorCalculationMethod: item.indicatorCalculationMethod,
          indicatorMonitoringResults: '监测中',
          supportingDocuments: item.supportingDocuments,
          remarks: item.remarks
        }
      ];
      this.showAddModal = true;
    },
    deleteItem(id) {
      if (confirm('确定要删除这条数据吗？')) {
        this.data = this.data.filter(item => item.id !== id);
      }
    },
    handleFileUpload(event) {
      const file = event.target.files[0];
      if (file) {
        this.fileName = file.name;
        this.formData.supportingDocuments = file.name;
      }
    },
    previewFile(fileName) {
      // 这里只是模拟文件预览，实际项目中需要根据文件类型和存储位置进行处理
      alert(`预览文件: ${fileName}`);
    },
    submitForm() {
      if (!this.formData.projectName || !this.formData.implementationMethod) {
        alert('请填写必填字段');
        return;
      }
      
      if (this.isEditing) {
        const index = this.data.findIndex(item => item.id === this.formData.id);
        if (index !== -1) {
          this.data[index] = { ...this.formData };
        }
      } else {
        const newItem = {
          id: this.data.length + 1,
          ...this.formData
        };
        this.data.push(newItem);
      }
      
      this.showAddModal = false;
      this.resetForm();
    },
    resetForm() {
      this.isEditing = false;
      this.fileName = '';
      this.formData = {
        unit: '',
        projectName: '',
        implementationMethod: '',
        responsibleDept: '',
        contactPerson: '',
        type: '',
        startDate: '',
        endDate: '',
        implementationEntity: '',
        projectOverview: '',
        projectProgress: '',
        verificationMethod: '',
        energyEnvironmentalIndicators: '',
        indicatorCalculationMethod: '',
        indicatorMonitoringResults: '',
        supportingDocuments: '',
        remarks: ''
      };
    }
  }
}
</script>

<style scoped>
.management-plan {
  width: 100%;
}

.page-title {
  font-size: 20px;
  font-weight: bold;
  margin-bottom: 20px;
  color: #333;
}

/* 筛选器布局优化 */
.filter-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  width: 100%;
}

.filter-item {
  display: flex;
  align-items: center;
  gap: 8px;
}

.filter-actions {
  display: flex;
  gap: 10px;
}

.filter-input {
  padding: 6px 10px;
  border: 1px solid #ddd;
  border-radius: 4px;
  font-size: 14px;
  width: 200px;
}

/* 表格宽度自适应 */
.table-container {
  overflow-x: auto;
  margin-top: 20px;
}

.table-wrapper {
  min-width: 1200px;
}

.table {
  width: 100%;
  border-collapse: collapse;
  border: 1px solid #e0e0e0;
}

.table th,
.table td {
  padding: 10px;
  text-align: left;
  border-bottom: 1px solid #e0e0e0;
  border-right: 1px solid #e0e0e0;
  white-space: nowrap;
}

.table th {
  background-color: #f9f9f9;
  font-weight: bold;
  min-width: 100px;
  font-size: 14px;
  border-right: 1px solid #e0e0e0;
  border-top: 1px solid #e0e0e0;
}

.table th:first-child,
.table td:first-child {
  border-left: 1px solid #e0e0e0;
}

/* 操作按钮排列优化 */
.table td:last-child {
  display: flex;
  gap: 8px;
  align-items: center;
}

/* 处理长文本 */
.table td {
  overflow: hidden;
  text-overflow: ellipsis;
  max-width: 150px;
}

.table td:hover {
  white-space: normal;
  overflow: visible;
  position: relative;
  z-index: 1;
  background-color: #f9f9f9;
  box-shadow: 0 0 5px rgba(0, 0, 0, 0.1);
}

/* 弹窗样式 */
.modal {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background-color: rgba(0, 0, 0, 0.5);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 1000;
}

.modal-content {
  background-color: white;
  border-radius: 8px;
  padding: 20px;
  width: 98%;
  max-width: 1600px;
  max-height: 90vh;
  overflow-y: auto;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
}

/* 修改记录列表样式 */
.record-list {
  margin-top: 20px;
  border: 1px solid #e0e0e0;
  border-radius: 4px;
  overflow: auto;
  max-width: 100%;
}

.record-header-row {
  display: flex;
  background-color: #f0f0f0;
  font-weight: 500;
  border-bottom: 1px solid #e0e0e0;
}

.record-header-cell {
  padding: 12px 15px;
  border-right: 1px solid #e0e0e0;
}

.record-header-cell.date {
  width: 150px;
}

.record-header-cell.user {
  width: 120px;
}

.record-header-cell.unit {
  width: 120px;
}

.record-header-cell.project {
  width: 200px;
}

.record-header-cell.method {
  width: 150px;
}

.record-header-cell.dept {
  width: 150px;
}

.record-header-cell.contact {
  width: 120px;
}

.record-header-cell.type {
  width: 100px;
}

.record-header-cell.start,
.record-header-cell.end {
  width: 120px;
}

.record-header-cell.location {
  width: 200px;
}

.record-header-cell.overview,
.record-header-cell.progress {
  width: 250px;
}

.record-header-cell.verification {
  width: 150px;
}

.record-header-cell.indicators {
  width: 200px;
}

.record-header-cell.calculation {
  width: 150px;
}

.record-header-cell.results {
  width: 120px;
}

.record-header-cell.documents {
  width: 150px;
}

.record-header-cell.remarks {
  flex: 1;
  min-width: 150px;
}

.record-header-cell:last-child {
  border-right: none;
}

.record-row {
  display: flex;
  border-bottom: 1px solid #e0e0e0;
}

.record-row:last-child {
  border-bottom: none;
}

.record-cell {
  padding: 12px 15px;
  border-right: 1px solid #e0e0e0;
}

.record-cell:last-child {
  border-right: none;
}

.record-cell.date {
  width: 150px;
  color: #666;
}

.record-cell.user {
  width: 120px;
  color: #0066cc;
}

.record-cell.unit {
  width: 120px;
}

.record-cell.project {
  width: 200px;
}

.record-cell.method {
  width: 150px;
}

.record-cell.dept {
  width: 150px;
}

.record-cell.contact {
  width: 120px;
}

.record-cell.type {
  width: 100px;
}

.record-cell.start,
.record-cell.end {
  width: 120px;
}

.record-cell.location {
  width: 200px;
}

.record-cell.overview,
.record-cell.progress {
  width: 250px;
}

.record-cell.verification {
  width: 150px;
}

.record-cell.indicators {
  width: 200px;
}

.record-cell.calculation {
  width: 150px;
}

.record-cell.results {
  width: 120px;
}

.record-cell.documents {
  width: 150px;
}

.record-cell.remarks {
  flex: 1;
  min-width: 150px;
}

.modal-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 20px;
  padding-bottom: 10px;
  border-bottom: 1px solid #e0e0e0;
}

.modal-title {
  margin: 0;
  font-size: 18px;
  font-weight: bold;
}

.modal-close {
  background: none;
  border: none;
  font-size: 24px;
  cursor: pointer;
  color: #999;
}

.modal-body {
  margin-bottom: 20px;
}

.modal-footer {
  display: flex;
  justify-content: flex-end;
  gap: 10px;
  padding-top: 10px;
  border-top: 1px solid #e0e0e0;
}

/* 表单样式 */
.form-group {
  margin-bottom: 15px;
}

.form-label {
  display: block;
  margin-bottom: 5px;
  font-weight: 500;
}

.required {
  color: red;
  margin-left: 2px;
}

.form-control {
  width: 100%;
  padding: 8px 12px;
  border: 1px solid #ddd;
  border-radius: 4px;
  font-size: 14px;
}

.form-control:focus {
  outline: none;
  border-color: #0066cc;
  box-shadow: 0 0 0 2px rgba(0, 102, 204, 0.2);
}

/* 文件上传样式 */
.file-upload {
  position: relative;
  width: 100%;
}

.file-input {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  opacity: 0;
  cursor: pointer;
  z-index: 2;
}

.file-label {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 8px 12px;
  border: 1px solid #ddd;
  border-radius: 4px;
  background-color: #f9f9f9;
  cursor: pointer;
  transition: all 0.3s ease;
}

.file-label:hover {
  border-color: #0066cc;
  background-color: #f0f7ff;
}

.file-icon {
  font-size: 16px;
}

.file-text {
  flex: 1;
  font-size: 14px;
  color: #333;
}

/* 支持文件链接样式 */
.file-link {
  color: #0066cc;
  text-decoration: none;
  cursor: pointer;
}

.file-link:hover {
  text-decoration: underline;
}

/* 响应式设计 */
@media (max-width: 768px) {
  .filter-row {
    flex-direction: column;
    align-items: flex-start;
    gap: 10px;
  }
  
  .filter-actions {
    width: 100%;
    justify-content: flex-end;
  }
  
  .modal-content {
    width: 95%;
    max-width: none;
  }
}
</style>