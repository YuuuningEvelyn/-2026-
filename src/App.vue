<template>
  <div class="app-container">
    <!-- 顶部导航栏 -->
    <header class="header">
      <div class="logo">碳管理平台</div>
    </header>
    
    <!-- 主体内容 -->
    <div class="main-content">
      <!-- 左侧菜单 -->
      <aside class="sidebar">
        <ul class="menu">
          <li class="menu-item">
            <a href="#">P-策划</a>
          </li>
          <li class="menu-item">
            <a href="#">法律能源库</a>
          </li>
          <li class="menu-item">
            <a href="#">法律法规识别</a>
          </li>
          <li class="menu-item">
            <a href="#">能源对象识别</a>
          </li>
          <li class="menu-item active">
            <span class="menu-title">目标指标及管理实施方案</span>
            <ul class="sub-menu">
              <li class="sub-menu-item">
                <router-link to="/target-indicators" class="router-link">目标指标</router-link>
              </li>
              <li class="sub-menu-item">
                <router-link to="/management-plan" class="router-link">管理实施方案</router-link>
              </li>
            </ul>
          </li>
          <li class="menu-item">
            <a href="#">D-实施</a>
          </li>
          <li class="menu-item">
            <a href="#">C-检查</a>
          </li>
          <li class="menu-item">
            <a href="#">A-处理</a>
          </li>
        </ul>
      </aside>
      
      <!-- 右侧内容区 -->
      <main class="content">
        <router-view />
      </main>
    </div>
  </div>
</template>

<style>
/* 全局样式重置 */
* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

body {
  font-family: Arial, sans-serif;
  font-size: 14px;
  color: #333;
  background-color: #f5f5f5;
}

/* 主容器 */
.app-container {
  width: 100vw;
  height: 100vh;
  display: flex;
  flex-direction: column;
}

/* 顶部导航栏 */
.header {
  height: 60px;
  background-color: #0066cc;
  color: white;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0 20px;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
}

.logo {
  font-size: 20px;
  font-weight: bold;
}

.header-actions {
  display: flex;
  gap: 10px;
}

.header-btn {
  background: none;
  border: none;
  color: white;
  padding: 8px 16px;
  border-radius: 4px;
  cursor: pointer;
  font-size: 14px;
}

.header-btn:hover {
  background-color: rgba(255, 255, 255, 0.1);
}

.header-btn.active {
  background-color: rgba(255, 255, 255, 0.2);
  font-weight: bold;
}

/* 主体内容 */
.main-content {
  flex: 1;
  display: flex;
  overflow: hidden;
}

/* 左侧菜单 */
.sidebar {
  width: 200px;
  background-color: #fff;
  border-right: 1px solid #e0e0e0;
  overflow-y: auto;
}

.menu {
  list-style: none;
}

.menu-item {
  margin: 0;
}

.menu-item a,
.menu-title {
  display: block;
  padding: 12px 20px;
  color: #333;
  text-decoration: none;
  cursor: pointer;
  transition: all 0.3s;
}

.menu-item a:hover,
.menu-title:hover {
  background-color: #f0f0f0;
}

.menu-item.active {
  background-color: #e6f2ff;
}

.menu-item.active > a,
.menu-item.active > .menu-title {
  color: #0066cc;
  font-weight: bold;
}

/* 子菜单 */
.sub-menu {
  list-style: none;
  background-color: #f9f9f9;
}

.sub-menu-item {
  margin: 0;
}

.sub-menu-item a {
  padding-left: 40px;
  font-size: 13px;
}

.sub-menu-item a:hover {
  background-color: #f0f0f0;
}

.router-link {
  display: block;
  padding: 10px 20px;
  color: #333;
  text-decoration: none;
  transition: all 0.3s;
}

.router-link:hover {
  background-color: #f0f0f0;
}

.router-link-active {
  background-color: #e6f2ff;
  color: #0066cc;
  font-weight: bold;
}

/* 右侧内容区 */
.content {
  flex: 1;
  padding: 20px;
  overflow-y: auto;
  background-color: #f5f5f5;
}

/* 通用按钮样式 */
.btn {
  padding: 8px 16px;
  border: none;
  border-radius: 4px;
  cursor: pointer;
  font-size: 14px;
  transition: all 0.3s;
}

.btn-primary {
  background-color: #0066cc;
  color: white;
}

.btn-primary:hover {
  background-color: #0052a3;
}

.btn-secondary {
  background-color: #f0f0f0;
  color: #333;
  border: 1px solid #ddd;
}

.btn-secondary:hover {
  background-color: #e0e0e0;
}

/* 表格样式 */
.table-container {
  background-color: white;
  border-radius: 4px;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
  margin-top: 20px;
}

.table-header {
  padding: 16px;
  border-bottom: 1px solid #e0e0e0;
  font-weight: bold;
  font-size: 16px;
}

.table {
  width: 100%;
  border-collapse: collapse;
}

.table th,
.table td {
  padding: 12px 16px;
  text-align: left;
  border-bottom: 1px solid #e0e0e0;
}

.table th {
  background-color: #f9f9f9;
  font-weight: bold;
}

.table tr:hover {
  background-color: #f5f5f5;
}

/* 表单样式 */
.form-group {
  margin-bottom: 16px;
}

.form-label {
  display: block;
  margin-bottom: 8px;
  font-weight: bold;
  color: #333;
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

/* 弹窗样式 */
.modal {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background-color: rgba(0, 0, 0, 0.5);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 1000;
}

.modal-content {
  background-color: white;
  border-radius: 4px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
  width: 80%;
  max-width: 600px;
  max-height: 80vh;
  overflow-y: auto;
}

.modal-header {
  padding: 16px;
  border-bottom: 1px solid #e0e0e0;
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.modal-title {
  font-size: 16px;
  font-weight: bold;
  color: #333;
}

.modal-close {
  background: none;
  border: none;
  font-size: 20px;
  cursor: pointer;
  color: #999;
}

.modal-close:hover {
  color: #333;
}

.modal-body {
  padding: 20px;
}

.modal-footer {
  padding: 16px;
  border-top: 1px solid #e0e0e0;
  display: flex;
  justify-content: flex-end;
  gap: 10px;
}

/* 筛选器样式 */
.filter-container {
  background-color: white;
  padding: 16px;
  border-radius: 4px;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
  margin-bottom: 20px;
  display: flex;
  gap: 16px;
  align-items: center;
}

.filter-item {
  display: flex;
  align-items: center;
  gap: 8px;
}

.filter-label {
  font-weight: bold;
  color: #333;
}

.filter-select {
  padding: 6px 12px;
  border: 1px solid #ddd;
  border-radius: 4px;
  font-size: 14px;
}

/* 分页样式 */
.pagination {
  display: flex;
  justify-content: flex-end;
  align-items: center;
  gap: 10px;
  margin-top: 20px;
  padding: 16px;
  background-color: white;
  border-radius: 4px;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
}

.pagination-btn {
  padding: 6px 12px;
  border: 1px solid #ddd;
  background-color: white;
  border-radius: 4px;
  cursor: pointer;
  font-size: 14px;
}

.pagination-btn:hover {
  background-color: #f0f0f0;
}

.pagination-btn.active {
  background-color: #0066cc;
  color: white;
  border-color: #0066cc;
}

/* 响应式设计 */
@media (max-width: 768px) {
  .sidebar {
    width: 160px;
  }
  
  .content {
    padding: 10px;
  }
  
  .filter-container {
    flex-direction: column;
    align-items: flex-start;
  }
}
</style>