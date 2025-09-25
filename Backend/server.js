const express = require("express");
const mysql = require("mysql2");
const cors = require("cors");
const app = express();
app.use(cors());
app.use(express.json());

const db = mysql.createConnection({
  host: "localhost",
  user: "root",
  password: "Giri2006" || "giri2006",
  database: "accountingsoftware",
});

db.connect((err) => {
  if (err) {
    console.log(err);
  } else {
    console.log("connected");
  }
});

app.post("/login", (req, res) => {
  console.log(req.body);
  const username = req.body.username;
  const password = req.body.password;

  console.log(username, password);

  db.query(
    "select * from login where username = (?) and password = (?)",
    [username, password],
    (err, result) => {
      if (err) {
      } else {
        return res.json(result);
      }
    }
  );
});

app.post("/signup", (req, res) => {
  console.log(req.body);

  const username = req.body.newusername;
  const password = req.body.newpassword;
  const companyname = req.body.companyname; // Correct extraction

  console.log(username, password, companyname);

  db.query(
    "INSERT INTO login (username, password, companyname) VALUES (?, ?, ?)",
    [username, password, companyname],
    (err, result) => {
      if (err) {
        console.log(err);
        return res.status(500).json({ error: "Database error" });
      } else {
        return res
          .status(200)
          .json({ message: "User registered successfully", data: result });
      }
    }
  );
});


app.post("/inventoryadd", (req, res) => {
  const { id, name, units, salesprice, purchaseprice, hsncode } = req.body;
  if (!id || !name || !units || !salesprice || !purchaseprice || !hsncode) {
    return res.status(400).send("All fields are required");
  }
  db.query(
    "INSERT INTO products (productid, productname, units, purchase, hsncode, saleprice) VALUES (?, ?, ?, ?, ?, ?)",
    [id, name, units, purchaseprice, hsncode, salesprice],
    (err, result) => {
      if (err) {
        console.error("Database error:", err);
        return res.status(500).send("Failed to insert product");
      }
      console.log("Product inserted:", result);
      res.status(200).send("Product added successfully");
    }
  );
});

app.get("/products", (req, res) => {
  db.query("SELECT * FROM products", (err, result) => {
    if (err) {
      console.error("Database error:", err);
      return res.status(500).send("Failed to fetch products");
    }
    res.status(200).json(result);
  });
});

app.post("/expenseadd", (req, res) => {
  const { id, name, units, salesprice, purchaseprice, hsncode } = req.body;
  if (!id || !name || !units || !salesprice || !purchaseprice || !hsncode) {
    return res.status(400).send("All fields are required");
  }
  db.query(
    "INSERT INTO products (productid, productname, units, purchase, hsnCode, saleprice) VALUES (?, ?, ?, ?, ?, ?)",
    [id, name, units, purchaseprice, hsncode, salesprice],
    (err, result) => {
      if (err) {
        console.error("Database error:", err);
        return res.status(500).send("Failed to insert product");
      }
      console.log("Product inserted:", result);
      res.status(200).send("Product added successfully");
    }
  );
});

app.post("/add-expense", (req, res) => {
  const {
    type,
    paidFrom,
    category,
    date,
    amount,
    description,
    vendor,
    gstTax,
    sellerGstId,
  } = req.body.formData;

  console.log(sellerGstId); // Check if sellerGstId is being logged correctly

  if (!type || !paidFrom || !category || !date || !amount) {
    return res.status(400).send("All required fields must be filled.");
  }

  const sql = `
    INSERT INTO expense (expensetype, paid, category, dates, amount, descriptions, gst, seller_id, vendername)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
  `;

  db.query(
    sql,
    [
      type,
      paidFrom,
      category,
      date,
      amount,
      description,
      gstTax || null,
      sellerGstId || null,
      vendor || null,
    ],
    (err, result) => {
      if (err) {
        console.error("Error inserting data:", err);
        return res.status(500).send("Error inserting data into the database.");
      } else {
        console.log("Expense added");
        return res.status(200).send("Expense added successfully."); // Send success response
      }
    }
  );
});




app.post("/getcompany",(req,res)=>{

const sql=`Select * from login where username ="`+req.body.name+`"`
db.query(sql, (err, result) => {
  if (err) {
    console.error("Error inserting data:", err);
    return res.status(500).send("Error inserting data into the database.");
  } else {
    // console.log(" added");
    res
    .status(200)
    .send({ message: result });
    } // Send success response
  })
})



app.post("/getsale", (req, res) => {
  const { saleId } = req.body;

  if (!saleId) {
    return res.status(400).send("Sale ID is required.");
  }

  const query = `
    SELECT customer, paid, dates, contact, tax, address, product, amount
    FROM createsales
    WHERE id = ?
  `;

  db.query(query, [saleId], (err, result) => {
    if (err) {
      console.error("Error fetching sale:", err);
      return res.status(500).send("Error fetching sale data.");
    }

    if (result.length === 0) {
      return res.status(404).send("Sale not found.");
    }

    res.status(200).send({ sale: result[0] });
  });
});


// db.query("insert into ", (err, result) => {
//   if (err) {
//     console.error("Database error:", err);
//     return res.status(500).send("Failed to fetch products");
//   }
//   res.status(200).json(result);
// });

app.post("/addproduct", (req, res) => {
  console.log(req.body.data);
  db.query(
    "SELECT * FROM accountingsoftware.products where productid=" +
      req.body.data,
    (err, result) => {
      if (err) {
        console.error("Database error:", err);
        return res.status(500).send("Failed to fetch products");
      }
      console.log(result);
      res.status(200).json(result);
    }
  );

  // db.query("insert into ", (err, result) => {
  //   if (err) {
  //     console.error("Database error:", err);
  //     return res.status(500).send("Failed to fetch products");
  //   }
  //   res.status(200).json(result);
  // });
});
app.get("/showexpense", (req, res) => {
  db.query("SELECT * FROM expense", (err, result) => {
    if (err) {
      console.error("Database error:", err);
      return res.status(500).send("Failed to fetch products");
    }
    res.status(200).json(result);
  });
});

app.get("/accountspurchase", (req, res) => {
  db.query("SELECT * FROM expense WHERE gst>0", (err, result) => {
    if (err) {
      console.error("Database error:", err);
      return res.status(500).send("Failed to fetch products");
    }
    res.status(200).json(result);
  });
});
app.get("/total-expense", (req, res) => {
  const sql = "SELECT SUM(amount) AS totalExpense FROM expense";  // Sum all expense amounts

  db.query(sql, (err, result) => {
    if (err) {
      console.error("Error fetching total expense:", err);
      return res.status(500).send("Error fetching total expense.");
    } else {
      res.status(200).json({ totalExpense: result[0].totalExpense });  // Send the total expense
    }
  });
});


app.listen(5000, () => {
  console.log("Server is running on port 5000");
});
