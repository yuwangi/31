# 学生管理系统 (Student Management System)

基于 TypeScript 开发的简易学生管理系统，演示了面向对象编程（OOP）、泛型（Generics）和模块化开发。

## 📖 项目简介

这是一个使用 TypeScript 编写的控制台应用程序。系统包含了学生信息的增加、删除、修改和查询功能。
核心特性：
- **类型安全**：使用 Interface 和 Enum 定义数据结构。
- **面向对象**：使用 Class 继承 (`Student` extends `Person`)。
- **泛型复用**：使用泛型 `Manager<T>` 实现通用的增删改查逻辑。

## 🚀 快速开始

### 1. 环境准备
确保你的电脑已安装 [Node.js](https://nodejs.org/) (建议 v14+)。

### 2. 安装依赖
在项目根目录下打开终端，运行以下命令安装 TypeScript 和相关工具：

```bash
npm install
```

### 3. 运行项目
使用 `ts-node` 直接运行 TypeScript 代码：

```bash
# 方式一：使用 package.json 脚本 (推荐)
npm start

# 方式二：直接调用 ts-node
npx ts-node src/main.ts
```

运行后，你将在终端看到系统自动执行的一系列操作演示（添加学生、列表展示、更新信息、删除学生）。

## 📂 项目结构

```text
├── src/
│   ├── models/
│   │   ├── types.ts       # 接口 (Interface) 和 枚举 (Enum) 定义
│   │   ├── Person.ts      # 基类 Person
│   │   └── Student.ts     # 子类 Student (继承自 Person)
│   ├── services/
│   │   └── Manager.ts     # 泛型管理类 (CRUD 逻辑)
│   └── main.ts            # 程序入口 (功能演示)
├── package.json           # 项目配置与依赖
├── tsconfig.json          # TypeScript 编译配置
└── self_test_report.md    # 自测报告
```

## 🛠️ 常用命令

- **安装依赖**: `npm install`
- **运行程序**: `npm start`
- **编译 JS**: `npx tsc` (编译后的文件会在 `dist/` 目录)

## 📝 开发者说明

如果你想修改业务逻辑：
1. **新增数据模型**：在 `src/models` 下创建新的类。
2. **修改业务逻辑**：在 `src/services/Manager.ts` 中调整管理逻辑。
3. **测试功能**：修改 `src/main.ts` 中的调用代码进行测试。
