<template>
  <div class="target-indicators">
    <!-- 页面标题 -->
    <h1 class="page-title">目标指标管理</h1>
    
    <!-- 筛选器 -->
    <div class="filter-container">
      <div class="filter-row">
        <div class="filter-item">
          <label class="filter-label">统计年份：</label>
          <select class="filter-select" v-model="selectedYear">
            <option value="2026">2026</option>
            <option value="2025">2025</option>
            <option value="2024">2024</option>
            <option value="2023">2023</option>
          </select>
        </div>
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
            <th>单位</th>
            <th>总能耗（吨标煤）</th>
            <th>总碳排放（吨CO2）</th>
            <th>总用水（吨）</th>
            <th>总用电（万千瓦时）</th>
            <th>汽油用量（吨）</th>
            <th>柴油用量（吨）</th>
            <th>天然气用量（立方米）</th>
            <th>蒸汽用量（吨）</th>
            <th class="env-target-column">环境目标</th>
            <th>操作</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="item in paginatedData" :key="item.id">
            <td>{{ item.unit }}</td>
            <td>{{ item.totalEnergy }}</td>
            <td>{{ item.totalCarbon }}</td>
            <td>{{ item.totalWater }}</td>
            <td>{{ item.totalElectricity }}</td>
            <td>{{ item.gasoline }}</td>
            <td>{{ item.diesel }}</td>
            <td>{{ item.naturalGas }}</td>
            <td>{{ item.steam }}</td>
            <td class="env-target-cell" :title="item.environmentalTarget">{{ item.environmentalTarget ? item.environmentalTarget.substring(0, 5) + '...' : '' }}</td>
            <td>
              <button class="btn btn-secondary" @click="editItem(item)">编辑</button>
              <button class="btn btn-secondary" style="margin-left: 8px;" @click="editItem(item)">修改记录</button>
            </td>
          </tr>
        </tbody>
        <!-- 合计行 -->
        <tfoot>
          <tr class="total-row">
            <td><strong>合计</strong></td>
            <td><strong>{{ totalData.totalEnergy.toFixed(2) }}</strong></td>
            <td><strong>{{ totalData.totalCarbon.toFixed(2) }}</strong></td>
            <td><strong>{{ totalData.totalWater.toFixed(2) }}</strong></td>
            <td><strong>{{ totalData.totalElectricity.toFixed(2) }}</strong></td>
            <td><strong>{{ totalData.gasoline.toFixed(2) }}</strong></td>
            <td><strong>{{ totalData.diesel.toFixed(2) }}</strong></td>
            <td><strong>{{ totalData.naturalGas.toFixed(2) }}</strong></td>
            <td><strong>{{ totalData.steam.toFixed(2) }}</strong></td>
            <td class="env-target-cell"></td>
            <td></td>
          </tr>
        </tfoot>
        </table>
      </div>
    </div>
    
    <!-- 分页 -->
    <div class="pagination">
      <span>显示 1-{{ Math.min(20, filteredData.length) }} 条，共 {{ filteredData.length }} 条</span>
      <button class="pagination-btn" :disabled="currentPage === 1">上一页</button>
      <button v-for="page in totalPages" :key="page" class="pagination-btn" :class="{ active: currentPage === page }" @click="currentPage = page">{{ page }}</button>
      <button class="pagination-btn" :disabled="currentPage === totalPages">下一页</button>
    </div>
    
    <!-- 新增/编辑弹窗 -->
    <div class="modal" v-if="showAddModal">
      <div class="modal-content" style="width: 90%; max-width: 1000px;">
        <div class="modal-header">
          <h3 class="modal-title">{{ isEditing ? '修改记录' : '新增目标指标' }}</h3>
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
                <div class="record-header-cell energy">总能耗（吨标煤）</div>
                <div class="record-header-cell carbon">总碳排放（吨CO2）</div>
                <div class="record-header-cell water">总用水（吨）</div>
                <div class="record-header-cell electricity">总用电（万千瓦时）</div>
                <div class="record-header-cell gasoline">汽油用量（吨）</div>
                <div class="record-header-cell diesel">柴油用量（吨）</div>
                <div class="record-header-cell gas">天然气用量（立方米）</div>
                <div class="record-header-cell steam">蒸汽用量（吨）</div>
                <div class="record-header-cell target">环境目标</div>
              </div>
              <div v-for="record in modificationRecords" :key="record.id" class="record-row">
                <div class="record-cell date">{{ record.date }}</div>
                <div class="record-cell user">{{ record.user }}</div>
                <div class="record-cell unit">{{ record.unit }}</div>
                <div class="record-cell energy">{{ record.totalEnergy }}</div>
                <div class="record-cell carbon">{{ record.totalCarbon }}</div>
                <div class="record-cell water">{{ record.totalWater }}</div>
                <div class="record-cell electricity">{{ record.totalElectricity }}</div>
                <div class="record-cell gasoline">{{ record.gasoline }}</div>
                <div class="record-cell diesel">{{ record.diesel }}</div>
                <div class="record-cell gas">{{ record.naturalGas }}</div>
                <div class="record-cell steam">{{ record.steam }}</div>
                <div class="record-cell target" :title="record.environmentalTarget">{{ record.environmentalTarget ? record.environmentalTarget.substring(0, 10) + '...' : '' }}</div>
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
                  <option value="">请选择单位</option>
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
                <label class="form-label">总能耗（吨标煤）</label>
                <input type="number" class="form-control" v-model.number="formData.totalEnergy" required step="0.01">
              </div>
              <div class="form-group">
                <label class="form-label">总碳排放（吨CO2）</label>
                <input type="number" class="form-control" v-model.number="formData.totalCarbon" required step="0.01">
              </div>
              <div class="form-group">
                <label class="form-label">总用水（吨）</label>
                <input type="number" class="form-control" v-model.number="formData.totalWater" required step="0.01">
              </div>
              <div class="form-group">
                <label class="form-label">总用电（万千瓦时）</label>
                <input type="number" class="form-control" v-model.number="formData.totalElectricity" required step="0.01">
              </div>
              <div class="form-group">
                <label class="form-label">汽油用量（吨）</label>
                <input type="number" class="form-control" v-model.number="formData.gasoline" required step="0.01">
              </div>
              <div class="form-group">
                <label class="form-label">柴油用量（吨）</label>
                <input type="number" class="form-control" v-model.number="formData.diesel" required step="0.01">
              </div>
              <div class="form-group">
                <label class="form-label">天然气用量（立方米）</label>
                <input type="number" class="form-control" v-model.number="formData.naturalGas" required step="0.01">
              </div>
              <div class="form-group">
                <label class="form-label">蒸汽用量（吨）</label>
                <input type="number" class="form-control" v-model.number="formData.steam" required step="0.01">
              </div>
              <div class="form-group">
                <label class="form-label">环境目标</label>
                <textarea class="form-control" v-model="formData.environmentalTarget" rows="3"></textarea>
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
  name: 'TargetIndicators',
  data() {
    return {
      selectedYear: '2026',
      selectedUnit: '运控中心',
      showAddModal: false,
      isEditing: false,
      currentPage: 1,
      pageSize: 20,
      formData: {
        unit: '',
        totalEnergy: 0,
        totalCarbon: 0,
        totalWater: 0,
        totalElectricity: 0,
        gasoline: 0,
        diesel: 0,
        naturalGas: 0,
        steam: 0,
        environmentalTarget: ''
      },
      modificationRecords: [],
      currentItem: null,
      data: [
        {
          id: 1,
          unit: '运控中心',
          totalEnergy: 144.49,
          totalCarbon: 745.45,
          totalWater: 3545.12,
          totalElectricity: 1168.80,
          gasoline: 3.42,
          diesel: 0.00,
          naturalGas: 0.00,
          steam: 0.00,
          environmentalTarget: '3.需研究智慧园区如区控排水管理等，及时修编4.完成使能范围内生活污水全部接入机场公司雨污系统工作'
        },
        {
          id: 2,
          unit: '飞管部',
          totalEnergy: 177.09,
          totalCarbon: 8648.77,
          totalWater: 10000.00,
          totalElectricity: 1784.99,
          gasoline: 71.07,
          diesel: 54.95,
          naturalGas: 0.00,
          steam: 0.00,
          work: '1.持续推进机场范围内生活污水全部接入机场公司雨污系统工作2.完成能源管理体系认证监督审核，持续改进3.完成机场范围内生活污水全部接入机场公司雨污系统工作',
          environmentalTarget: ''
        },
        {
          id: 3,
          unit: '第一航管公司',
          totalEnergy: 2164.07,
          totalCarbon: 19923.74,
          totalWater: 139075.00,
          totalElectricity: 17712.32,
          gasoline: 2.90,
          diesel: 0.00,
          naturalGas: 0.00,
          steam: 0.00,
          environmentalTarget: '3.需研究智慧园区如区控排水管理等，及时修编4.完成使能范围内生活污水全部接入机场公司雨污系统工作'
        },
        {
          id: 4,
          unit: '第二航管公司',
          totalEnergy: 10728.46,
          totalCarbon: 55684.99,
          totalWater: 890000.00,
          totalElectricity: 8795.42,
          gasoline: 10.00,
          diesel: 0.00,
          naturalGas: 210.00,
          steam: 0.00,
          environmentalTarget: '1.推进绿色建筑认证工作，2026年完成2.完成能源管理体系认证监督审核，持续改进3.完成机场范围内生活污水全部接入机场公司雨污系统工作'
        },
        {
          id: 5,
          unit: '公管分公司',
          totalEnergy: 996.78,
          totalCarbon: 1996.98,
          totalWater: 58345.00,
          totalElectricity: 1945.99,
          gasoline: 6.95,
          diesel: 0.00,
          naturalGas: 0.00,
          steam: 0.00,
          environmentalTarget: '1.推进绿色建筑认证工作，2026年完成2.完成能源管理体系认证监督审核，持续改进3.完成机场范围内生活污水全部接入机场公司雨污系统工作'
        },
        {
          id: 6,
          unit: '巡督大队',
          totalEnergy: 0.00,
          totalCarbon: 0.00,
          totalWater: 0.00,
          totalElectricity: 0.00,
          gasoline: 0.00,
          diesel: 0.00,
          naturalGas: 0.00,
          steam: 0.00,
          environmentalTarget: '持续推进机场范围内生活污水全部接入机场公司雨污系统工作'
        },
        {
          id: 7,
          unit: '商业部',
          totalEnergy: 6.71,
          totalCarbon: 34.48,
          totalWater: 0.00,
          totalElectricity: 5.46,
          gasoline: 0.00,
          diesel: 0.00,
          naturalGas: 0.00,
          steam: 0.00,
          environmentalTarget: '持续推进机场范围内生活污水全部接入机场公司雨污系统工作'
        },
        {
          id: 8,
          unit: '安检',
          totalEnergy: 134.61,
          totalCarbon: 131.95,
          totalWater: 773.21,
          totalElectricity: 104.46,
          gasoline: 89.95,
          diesel: 0.70,
          naturalGas: 0.00,
          steam: 0.00,
          environmentalTarget: '3.需研究智慧园区如区控排水管理等，及时修编4.完成使能范围内生活污水全部接入机场公司雨污系统工作'
        },
        {
          id: 9,
          unit: '消防',
          totalEnergy: 279.91,
          totalCarbon: 1058.95,
          totalWater: 2992.00,
          totalElectricity: 62.85,
          gasoline: 11.15,
          diesel: 3.50,
          naturalGas: 0.00,
          steam: 0.00,
          environmentalTarget: '持续推进机场范围内生活污水全部接入机场公司雨污系统工作'
        },
        {
          id: 10,
          unit: '动力分公司',
          totalEnergy: 830.32,
          totalCarbon: 495.85,
          totalWater: 11932.34,
          totalElectricity: 672.57,
          gasoline: 9.10,
          diesel: 0.00,
          naturalGas: 0.00,
          steam: 0.00,
          environmentalTarget: '持续推进机场范围内生活污水全部接入机场公司雨污系统工作'
        },
        {
          id: 11,
          unit: '航服分公司',
          totalEnergy: 21.79,
          totalCarbon: 93.85,
          totalWater: 0.00,
          totalElectricity: 3.69,
          gasoline: 11.72,
          diesel: 0.00,
          naturalGas: 0.00,
          steam: 0.00,
          environmentalTarget: '持续推进机场范围内生活污水全部接入机场公司雨污系统工作'
        },
        {
          id: 12,
          unit: '白云信科',
          totalEnergy: 126.31,
          totalCarbon: 815.61,
          totalWater: 0.00,
          totalElectricity: 124.74,
          gasoline: 4.95,
          diesel: 1.40,
          naturalGas: 0.00,
          steam: 0.00,
          environmentalTarget: '持续推进机场范围内生活污水全部接入机场公司雨污系统工作'
        },
        {
          id: 13,
          unit: '地勤公司',
          totalEnergy: 1981.34,
          totalCarbon: 6906.97,
          totalWater: 4062.72,
          totalElectricity: 480.09,
          gasoline: 124.41,
          diesel: 829.63,
          naturalGas: 0.00,
          steam: 0.00,
          environmentalTarget: '1.推进绿色建筑认证工作，2026年完成2.完成能源管理体系认证监督审核，持续改进3.完成机场范围内生活污水全部接入机场公司雨污系统工作'
        },
        {
          id: 14,
          unit: '空港快线公司',
          totalEnergy: 4990.18,
          totalCarbon: 14411.07,
          totalWater: 115535.88,
          totalElectricity: 982.35,
          gasoline: 40.00,
          diesel: 2292.26,
          naturalGas: 0.00,
          steam: 0.00,
          environmentalTarget: '1.推进绿色建筑认证工作，2026年完成2.完成能源管理体系认证监督审核，持续改进3.完成机场范围内生活污水全部接入机场公司雨污系统工作'
        },
        {
          id: 15,
          unit: '商旅公司',
          totalEnergy: 3516.58,
          totalCarbon: 13904.28,
          totalWater: 34205.73,
          totalElectricity: 1919.88,
          gasoline: 116.60,
          diesel: 9.63,
          naturalGas: 598000.00,
          steam: 0.00,
          environmentalTarget: '1.推进绿色建筑认证工作，2026年完成2.完成能源管理体系认证监督审核，持续改进3.完成机场范围内生活污水全部接入机场公司雨污系统工作'
        },
        {
          id: 16,
          unit: '空港设备公司',
          totalEnergy: 8883.23,
          totalCarbon: 45906.44,
          totalWater: 470240.88,
          totalElectricity: 7200.00,
          gasoline: 0.61,
          diesel: 9.29,
          naturalGas: 0.00,
          steam: 0.00,
          environmentalTarget: '持续推进机场范围内生活污水全部接入机场公司雨污系统工作'
        },
        {
          id: 17,
          unit: '航食科技公司',
          totalEnergy: 39.64,
          totalCarbon: 296.51,
          totalWater: 0.00,
          totalElectricity: 46.73,
          gasoline: 0.00,
          diesel: 0.00,
          naturalGas: 0.00,
          steam: 0.00,
          environmentalTarget: '持续推进机场范围内生活污水全部接入机场公司雨污系统工作'
        },
        {
          id: 18,
          unit: '广告公司',
          totalEnergy: 1.18,
          totalCarbon: 9.72,
          totalWater: 75.00,
          totalElectricity: 1.80,
          gasoline: 0.00,
          diesel: 0.00,
          naturalGas: 0.00,
          steam: 0.00,
          environmentalTarget: '持续推进机场范围内生活污水全部接入机场公司雨污系统工作'
        },
        {
          id: 19,
          unit: '机场通',
          totalEnergy: 96.32,
          totalCarbon: 307.64,
          totalWater: 12.94,
          totalElectricity: 47.46,
          gasoline: 1.90,
          diesel: 0.00,
          naturalGas: 0.00,
          steam: 0.00,
          environmentalTarget: '持续推进机场范围内生活污水全部接入机场公司雨污系统工作'
        }
      ]
    }
  },
  computed: {
    filteredData() {
      return this.data.filter(item => {
        return this.selectedUnit === '运控中心' || item.unit === this.selectedUnit;
      });
    },
    totalPages() {
      return Math.ceil(this.filteredData.length / this.pageSize);
    },
    paginatedData() {
      const startIndex = (this.currentPage - 1) * this.pageSize;
      const endIndex = startIndex + this.pageSize;
      return this.filteredData.slice(startIndex, endIndex);
    },
    totalData() {
      return this.filteredData.reduce((total, item) => {
        return {
          totalEnergy: total.totalEnergy + item.totalEnergy,
          totalCarbon: total.totalCarbon + item.totalCarbon,
          totalWater: total.totalWater + item.totalWater,
          totalElectricity: total.totalElectricity + item.totalElectricity,
          gasoline: total.gasoline + item.gasoline,
          diesel: total.diesel + item.diesel,
          naturalGas: total.naturalGas + item.naturalGas,
          steam: total.steam + item.steam
        };
      }, {
        totalEnergy: 0,
        totalCarbon: 0,
        totalWater: 0,
        totalElectricity: 0,
        gasoline: 0,
        diesel: 0,
        naturalGas: 0,
        steam: 0
      });
    }
  },
  methods: {
    editItem(item) {
      this.isEditing = true;
      this.formData = { ...item };
      this.currentItem = item;
      // 模拟获取修改记录，实际项目中应该从后端获取
      this.modificationRecords = [
        {
          id: 1,
          date: '2026-02-28',
          user: '管理员',
          unit: item.unit,
          totalEnergy: 12.34,
          totalCarbon: 98.76,
          totalWater: 1234.56,
          totalElectricity: 5.67,
          gasoline: 0.00,
          diesel: 0.00,
          naturalGas: 0.00,
          steam: 0.00,
          environmentalTarget: '持续推进机场范围内生活污水全部接入机场公司雨污系统工作'
        },
        {
          id: 2,
          date: '2026-02-27',
          user: '管理员',
          unit: item.unit,
          totalEnergy: 10.00,
          totalCarbon: 80.00,
          totalWater: 1000.00,
          totalElectricity: 5.00,
          gasoline: 0.00,
          diesel: 0.00,
          naturalGas: 0.00,
          steam: 0.00,
          environmentalTarget: '持续推进机场范围内生活污水全部接入机场公司雨污系统工作'
        }
      ];
      this.showAddModal = true;
    },
    deleteItem(id) {
      if (confirm('确定要删除这条数据吗？')) {
        this.data = this.data.filter(item => item.id !== id);
      }
    },
    submitForm() {
      if (!this.formData.unit || this.formData.totalEnergy === null) {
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
      this.formData = {
        unit: '',
        totalEnergy: 0,
        totalCarbon: 0,
        totalWater: 0,
        totalElectricity: 0,
        gasoline: 0,
        diesel: 0,
        naturalGas: 0,
        steam: 0,
        work: '',
        environmentalTarget: ''
      };
    }
  }
}
</script>

<style scoped>
.target-indicators {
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

/* 表格宽度自适应 */
.table-container {
  overflow-x: auto;
  margin-top: 20px;
}

.table-wrapper {
  min-width: 1000px;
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

/* 合计行样式 */
.total-row {
  background-color: #f0f8ff;
  font-weight: bold;
}

.total-row td {
  border-top: 2px solid #0066cc;
  border-bottom: 2px solid #0066cc;
}

/* 环境目标列样式 */
.env-target-column {
  width: 100px;
}

.env-target-cell {
  width: 100px;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  cursor: help;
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

.record-header-cell.energy,
.record-header-cell.carbon,
.record-header-cell.water,
.record-header-cell.electricity,
.record-header-cell.gasoline,
.record-header-cell.diesel,
.record-header-cell.gas,
.record-header-cell.steam {
  width: 100px;
  text-align: right;
}

.record-header-cell.target {
  flex: 1;
  min-width: 200px;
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
  min-width: 120px;
  width: 120px;
}

.record-cell.energy,
.record-cell.carbon,
.record-cell.water,
.record-cell.electricity,
.record-cell.gasoline,
.record-cell.diesel,
.record-cell.gas,
.record-cell.steam {
  min-width: 100px;
  width: 100px;
  text-align: right;
}

.record-cell.target {
  flex: 1;
  min-width: 200px;
  color: #333;
  line-height: 1.5;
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