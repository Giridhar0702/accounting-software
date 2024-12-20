import React, { useState } from "react";
import Sidebar from "../components/sidebar/sideBar";
import Dashboard from "../components/dashBoard/dashBoard";
import SalesTaxSummary from "../components/salesTax/salesTax";
import Expense from "../components/createExpanse/createExpense";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import Product from "../components/product/product";
import PurchaseList from "../components/purchaseTax/purchaseTax";
import SalesForm from "../components/salesFrom/salesFrom";
import SalesList from "../components/salesList/salesList";
import ExpenseList from "../components/Expanse/expenselist";
import LoginForm from "../components/login/signup";

function DashboardLayout({sidename}) {
  return (
    <div
      style={{
        display: "flex",
        width: "100vw",
        height: "100vh",
        overflow:'hidden'
      }}
    >
      <div style={{height:'100%', width:'20%'}}>
        <Sidebar sidename={sidename}/>
      </div>
      <div style={{height:'100%', width:'80%'}}>
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/sales-data" element={<SalesList/>} />
          <Route path="/expense" element={<ExpenseList />} />
          <Route path="/inventory" element={<Product />} /> 
          <Route path="/accounts" element={<SalesTaxSummary />} />
          <Route path="/sales-form" element={<SalesForm />} />
          <Route path="/PurchaseTaxSummary" element={<PurchaseList />} />
          <Route path="/SalesTaxSummary" element={<SalesTaxSummary />} />       
          
        </Routes>
      </div>
    </div>
  );
}

export default DashboardLayout;
