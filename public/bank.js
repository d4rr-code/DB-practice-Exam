export const sources = {
  "a": "98-364-2.pdf",
  "aa": "Database-Reviewer-1.pdf",
  "b": "gratisexam.com-Microsoft.Actual-Exams.98-364.v2014-06-10.by.Herbert.50q.pdf",
  "i": "ITS-reviewer-1.pdf",
  "guide": "ITS_Databases_Study_Guide_Formatted.pdf"
};

export const topics = {
  "data": {
    "name": "Tables and data types",
    "guide": "§1 · Tables, rows, columns, and data types",
    "pages": "p. 1"
  },
  "keys": {
    "name": "Keys and constraints",
    "guide": "§2 · Keys, relationships, and constraints",
    "pages": "pp. 1–2"
  },
  "design": {
    "name": "Design and normalization",
    "guide": "§3 · Planning, design, and normalization",
    "pages": "pp. 2–3"
  },
  "sql": {
    "name": "SQL commands",
    "guide": "§4 · SQL jobs",
    "pages": "p. 3"
  },
  "queries": {
    "name": "Filters, sorting and totals",
    "guide": "§5 · Reading results",
    "pages": "pp. 3–4"
  },
  "joins": {
    "name": "Joins, sets and subqueries",
    "guide": "§6 · Combining data",
    "pages": "p. 4"
  },
  "objects": {
    "name": "Views, indexes and procedures",
    "guide": "§7 · Views, indexes, and reusable database programs",
    "pages": "pp. 4–5"
  },
  "security": {
    "name": "Transactions, backups and security",
    "guide": "§8 · Transactions, backups, and security",
    "pages": "p. 5"
  }
};

export const questions = [
  {
    "id": "a1",
    "topic": "objects",
    "explanation": "Bitmap, B-tree, and hash are index structures used to find rows. Views present query results, and the other objects execute logic.",
    "stem": "The terms \"bitmap,\" \"b-tree,\" and \"hash\" refer to which type of database structure?",
    "choices": [
      "View",
      "Function",
      "Index",
      "Stored procedure",
      "Trigger"
    ],
    "correct": [
      2
    ],
    "type": "single",
    "refs": [
      {
        "source": "a",
        "number": 1,
        "page": 2
      },
      {
        "source": "aa",
        "number": 1,
        "page": 2
      }
    ]
  },
  {
    "id": "a2",
    "topic": "objects",
    "explanation": "An index helps a SELECT find qualifying rows. It uses storage and can add work when rows are inserted.",
    "stem": "One reason to add an index is to:",
    "choices": [
      "Decrease storage space.",
      "Increase database security.",
      "Improve performance of select statements.",
      "Improve performance of insert statements."
    ],
    "correct": [
      2
    ],
    "type": "single",
    "refs": [
      {
        "source": "a",
        "number": 2,
        "page": 2
      },
      {
        "source": "aa",
        "number": 2,
        "page": 2
      }
    ]
  },
  {
    "id": "a3",
    "topic": "design",
    "explanation": "Moving the repeating color columns into one row per product and color is normalization. It separates product details from the repeating group.",
    "stem": "You have a table that contains the following data.\nYou break the table into the following two tables.\nThis process is referred to as:",
    "choices": [
      "defragmentation",
      "normalization",
      "fragmentation",
      "denormalization"
    ],
    "correct": [
      1
    ],
    "type": "single",
    "context": [
      {
        "headers": [
          "ProductID",
          "ProductName",
          "Color1",
          "Color2",
          "Color3"
        ],
        "rows": [
          [
            "4545",
            "Shirt",
            "Blue",
            "Green",
            "Purple"
          ]
        ]
      },
      {
        "headers": [
          "ProductID",
          "ProductName"
        ],
        "rows": [
          [
            "4545",
            "Shirt"
          ]
        ]
      },
      {
        "headers": [
          "ProductID",
          "Color"
        ],
        "rows": [
          [
            "4545",
            "Blue"
          ],
          [
            "4545",
            "Green"
          ],
          [
            "4545",
            "Purple"
          ]
        ]
      }
    ],
    "refs": [
      {
        "source": "a",
        "number": 3,
        "page": "2–3"
      },
      {
        "source": "aa",
        "number": 3,
        "page": "2–3"
      }
    ]
  },
  {
    "id": "a4",
    "topic": "keys",
    "explanation": "Each ProductID determines a ProductCategory. Several products can share a category, so the dependency runs from ProductID to ProductCategory. The ITS reviewer prints additional letters for this question. The table supports the functional dependency from ProductID to ProductCategory.",
    "stem": "You have a table that contains the following data.\nWhich database term is used to describe the relationship between ProductID and ProductCategory?",
    "choices": [
      "Cohort",
      "Relationally dependent",
      "Deterministic",
      "Functionally dependent",
      "Compositional"
    ],
    "correct": [
      3
    ],
    "type": "single",
    "context": [
      {
        "headers": [
          "ProductID",
          "ProductCategory"
        ],
        "rows": [
          [
            "32",
            "books"
          ],
          [
            "25",
            "books"
          ],
          [
            "67",
            "movies"
          ],
          [
            "89",
            "movies"
          ]
        ]
      }
    ],
    "refs": [
      {
        "source": "a",
        "number": 4,
        "page": 3
      },
      {
        "source": "aa",
        "number": 4,
        "page": 3
      },
      {
        "source": "i",
        "number": 33,
        "page": 13
      },
      {
        "source": "i",
        "number": null,
        "page": 18
      }
    ]
  },
  {
    "id": "a6",
    "topic": "keys",
    "explanation": "One PRIMARY KEY declaration lists both OrderID and OrderItemID. The pair is the key. Two separate primary-key declarations do not define a composite key.",
    "stem": "Which statement creates a composite key?",
    "choices": [
      "CREATE TABLE Order\n(OrderID INTEGER PRIMARY KEY,\nOrderItemID INTEGER PRIMARY KEY)",
      "CREATE TABLE Order\n(OrderID INTEGER,\nOrderItemID INTEGER,\nPRIMARY KEY OrderID,\nPRIMARY KEY OrderItemID)",
      "CREATE TABLE Order\n(OrderID INTEGER,\nOrderItemID INTEGER,\nPRIMARY KEY)",
      "CREATE TABLE Order\n(OrderID INTEGER,\nOrderItemID INTEGER,\nPRIMARY KEY(OrderID, OrderItemID))"
    ],
    "correct": [
      3
    ],
    "type": "single",
    "codeChoices": true,
    "refs": [
      {
        "source": "a",
        "number": 6,
        "page": 4
      },
      {
        "source": "aa",
        "number": 6,
        "page": 4
      },
      {
        "source": "i",
        "number": 24,
        "page": 4
      }
    ]
  },
  {
    "id": "a7",
    "topic": "security",
    "explanation": "The 3:00 backup captures the earlier database state. The Customer table was created at 4:00 and is absent after restoring only that backup.",
    "stem": "At 3:00 P.M. (1500 hours), you create a backup of your database. At 4:00 P.M. (1600 hours), you create a table named Customer and import data into the table. At 5:00 P.M. (1700 hours), your server fails.\nYou run a script to apply only the 3:00 P.M. backup to your database. What is the result of the script?",
    "choices": [
      "The Customer table no longer exists.",
      "The Customer table is unaffected.",
      "The Customer table exists but has no data.",
      "The script fails."
    ],
    "correct": [
      0
    ],
    "type": "single",
    "refs": [
      {
        "source": "a",
        "number": 7,
        "page": 4
      },
      {
        "source": "aa",
        "number": 7,
        "page": 4
      }
    ]
  },
  {
    "id": "a8",
    "topic": "security",
    "explanation": "A restore recovers a database from a backup after corruption. Rolling back a transaction handles incomplete work.",
    "stem": "In which situation do you need to perform a restore on a database?",
    "choices": [
      "when data becomes corrupted in the database",
      "when you need to roll back a transaction",
      "when you encounter an error in your application",
      "when data needs to be deleted from the database"
    ],
    "correct": [
      0
    ],
    "type": "single",
    "refs": [
      {
        "source": "a",
        "number": 8,
        "page": 5
      },
      {
        "source": "aa",
        "number": 8,
        "page": 5
      }
    ]
  },
  {
    "id": "a9",
    "topic": "security",
    "explanation": "SELECT is the permission for reading table data. GRANT assigns that permission to the user.",
    "stem": "Which command should you use to give a user permission to read the data in a table?",
    "choices": [
      "ALLOW SELECT",
      "LET READ",
      "PERMIT READ",
      "GRANT SELECT"
    ],
    "correct": [
      3
    ],
    "type": "single",
    "refs": [
      {
        "source": "a",
        "number": 9,
        "page": 5
      },
      {
        "source": "aa",
        "number": 9,
        "page": 5
      },
      {
        "source": "a",
        "number": 114,
        "page": 55
      },
      {
        "source": "aa",
        "number": 114,
        "page": 55
      }
    ]
  },
  {
    "id": "a10",
    "topic": "security",
    "explanation": "CREATE USER sets up the database user. ALTER USER changes an existing user.",
    "stem": "You need to enable a new employee to authenticate to your database.\nWhich command should you use?",
    "choices": [
      "ALLOW USER",
      "CREATE USER",
      "ADD USER",
      "INSERT USER",
      "ALTER USER"
    ],
    "correct": [
      1
    ],
    "type": "single",
    "refs": [
      {
        "source": "a",
        "number": 10,
        "page": 5
      },
      {
        "source": "aa",
        "number": 10,
        "page": 5
      }
    ]
  },
  {
    "id": "a11",
    "topic": "keys",
    "explanation": "UNIQUE declares a column or combination of columns whose values must be unique. ORDER BY, GROUP BY, and DISTINCT are query constructs.",
    "stem": "Which keyword can be used in a create table statement?",
    "choices": [
      "ORDER BY",
      "DISTINCT",
      "GROUP BY",
      "UNIQUE"
    ],
    "correct": [
      3
    ],
    "type": "single",
    "refs": [
      {
        "source": "a",
        "number": 11,
        "page": "5–6"
      },
      {
        "source": "aa",
        "number": 11,
        "page": "5–6"
      }
    ]
  },
  {
    "id": "a12",
    "topic": "data",
    "explanation": "Product quantities are counts of whole items. INTEGER stores whole numbers. DOUBLE and FLOAT represent approximate numbers, and COUNT is a function.",
    "stem": "You need to store product quantities, and you want to minimize the amount of storage space that is used.\nWhich data type should you use?",
    "choices": [
      "INTEGER",
      "DOUBLE",
      "COUNT",
      "FLOAT"
    ],
    "correct": [
      0
    ],
    "type": "single",
    "refs": [
      {
        "source": "a",
        "number": 12,
        "page": 6
      },
      {
        "source": "aa",
        "number": 12,
        "page": 6
      }
    ]
  },
  {
    "id": "a13",
    "topic": "objects",
    "explanation": "In SQL Server, defining a primary key creates the unique index used to enforce it. NULL only controls whether a value is required. The standalone INDEX keyword shown in the last option is incomplete.",
    "stem": "Which statement will result in the creation of an index?",
    "choices": [
      "CREATE TABLE Employee\n(EmployeeID INTEGER PRIMARY KEY)",
      "CREATE TABLE Employee\n(EmployeeID INTEGER DISTINCT)",
      "CREATE TABLE Employee\n(EmployeeID INTEGER NULL)",
      "CREATE TABLE Employee\n(EmployeeID INTEGER INDEX)"
    ],
    "correct": [
      0
    ],
    "type": "single",
    "codeChoices": true,
    "refs": [
      {
        "source": "a",
        "number": 13,
        "page": 6
      },
      {
        "source": "aa",
        "number": 13,
        "page": 6
      }
    ]
  },
  {
    "id": "a14",
    "topic": "data",
    "explanation": "The two inserted values are non-null integers. RoadID has a NOT NULL rule and no uniqueness constraint in the definition, so 1234 can appear again.",
    "stem": "You have the following table definition:\nCREATE TABLE Road\n(RoadID INTEGER NOT NULL,\nDistance INTEGER NOT NULL)\nThe Road table contains the following data:\nYou execute the following statement:\nINSERT INTO Road VALUES (1234, 36)\nWhat is the result?",
    "choices": [
      "an error stating that NULL values are not allowed",
      "a new row in the table",
      "an error stating that duplicate IDs are not allowed",
      "a syntax error"
    ],
    "correct": [
      1
    ],
    "type": "single",
    "context": [
      {
        "headers": [
          "RoadID",
          "Distance"
        ],
        "rows": [
          [
            "1234",
            "22"
          ],
          [
            "1384",
            "34"
          ]
        ]
      }
    ],
    "refs": [
      {
        "source": "a",
        "number": 14,
        "page": 7
      },
      {
        "source": "aa",
        "number": 14,
        "page": 7
      }
    ]
  },
  {
    "id": "a15",
    "topic": "data",
    "explanation": "VARCHAR(30) permits values of varying length up to 30 characters. CHAR(30) uses a fixed width.",
    "stem": "You need to store product names that vary from three to 30 characters. You also need to minimize the amount of storage space that is used.\nWhich data type should you use?",
    "choices": [
      "VARCHAR (3, 30)",
      "CHAR (3, 30)",
      "VARCHAR (30)",
      "CHAR (30)"
    ],
    "correct": [
      2
    ],
    "type": "single",
    "refs": [
      {
        "source": "a",
        "number": 15,
        "page": 7
      },
      {
        "source": "aa",
        "number": 15,
        "page": 7
      }
    ]
  },
  {
    "id": "a16",
    "topic": "objects",
    "explanation": "A stored procedure lets the database execute a named group of SQL statements as a unit. Reusing database-side logic can improve performance.",
    "stem": "One reason to create a stored procedure is to:",
    "choices": [
      "Improve performance.",
      "Minimize storage space.",
      "Bypass case sensitivity requirements.",
      "Give the user control of the query logic."
    ],
    "correct": [
      0
    ],
    "type": "single",
    "refs": [
      {
        "source": "a",
        "number": 16,
        "page": "7–8"
      },
      {
        "source": "aa",
        "number": 16,
        "page": "7–8"
      }
    ]
  },
  {
    "id": "a17",
    "topic": "objects",
    "explanation": "EXECUTE is the permission needed to run a stored procedure. ALLOW, CALL, and RUN are the other words offered.",
    "stem": "Which permission does a user need in order to run a stored procedure?",
    "choices": [
      "EXECUTE",
      "ALLOW",
      "CALL",
      "RUN"
    ],
    "correct": [
      0
    ],
    "type": "single",
    "refs": [
      {
        "source": "a",
        "number": 17,
        "page": 8
      },
      {
        "source": "aa",
        "number": 17,
        "page": 8
      }
    ]
  },
  {
    "id": "a18",
    "topic": "objects",
    "explanation": "A view runs its defining query against its base table. Once the furniture rows are deleted, the view still exists and returns zero rows.",
    "stem": "You have a table named Product. You create a view that includes all the products from the Product table that are in the Furniture category.\nYou execute a statement on the Product table that deletes all the products in the Furniture category.\nAfter you execute the statement, the result set of the view is:",
    "choices": [
      "Empty",
      "Deleted",
      "Unchanged",
      "Archived"
    ],
    "correct": [
      0
    ],
    "type": "single",
    "refs": [
      {
        "source": "a",
        "number": 18,
        "page": 8
      },
      {
        "source": "aa",
        "number": 18,
        "page": 8
      },
      {
        "source": "i",
        "number": 27,
        "page": 7
      }
    ]
  },
  {
    "id": "a19",
    "topic": "sql",
    "explanation": "INSERT adds a row of data to a table. CREATE defines an object and ALTER changes an existing table definition.",
    "stem": "In SQL, an insert statement is used to add a:",
    "choices": [
      "User to a database.",
      "Row of data to a table.",
      "Table to a database.",
      "Column to a table definition."
    ],
    "correct": [
      1
    ],
    "type": "single",
    "refs": [
      {
        "source": "a",
        "number": 19,
        "page": 8
      },
      {
        "source": "aa",
        "number": 19,
        "page": 8
      }
    ]
  },
  {
    "id": "a20",
    "topic": "joins",
    "explanation": "A Cartesian product pairs each of the three rows in the first table with each of the three rows in the second, giving 3 × 3 = 9 rows.",
    "stem": "You have two tables. Each table has three rows.\nHow many rows will be included in the Cartesian product of these two tables?",
    "choices": [
      "0",
      "3",
      "6",
      "9"
    ],
    "correct": [
      3
    ],
    "type": "single",
    "refs": [
      {
        "source": "a",
        "number": 20,
        "page": 9
      },
      {
        "source": "aa",
        "number": 20,
        "page": 9
      },
      {
        "source": "a",
        "number": 95,
        "page": "44–45"
      },
      {
        "source": "aa",
        "number": 95,
        "page": "44–45"
      }
    ]
  },
  {
    "id": "a21",
    "topic": "sql",
    "explanation": "SELECT retrieves rows and can specify which columns to return.",
    "stem": "You are writing an SQL statement to retrieve rows from a table.\nWhich data manipulation language (DML) command should you use?",
    "choices": [
      "READ",
      "SELECT",
      "OUTPUT",
      "GET"
    ],
    "correct": [
      1
    ],
    "type": "single",
    "refs": [
      {
        "source": "a",
        "number": 21,
        "page": 9
      },
      {
        "source": "aa",
        "number": 21,
        "page": 9
      },
      {
        "source": "a",
        "number": 111,
        "page": 54
      },
      {
        "source": "aa",
        "number": 111,
        "page": 54
      }
    ]
  },
  {
    "id": "a22",
    "topic": "keys",
    "explanation": "A PRIMARY KEY requires a unique, non-null identifier for each customer row. A FOREIGN KEY checks a reference to another key.",
    "stem": "Which constraint ensures a unique value in the ID column for each customer?",
    "choices": [
      "DISTINCT",
      "FOREIGN KEY",
      "SEQUENTIAL",
      "PRIMARY KEY"
    ],
    "correct": [
      3
    ],
    "type": "single",
    "refs": [
      {
        "source": "a",
        "number": 22,
        "page": 9
      },
      {
        "source": "aa",
        "number": 22,
        "page": 9
      }
    ]
  },
  {
    "id": "a23",
    "topic": "data",
    "explanation": "A row contains the values for one record. A column represents one attribute across the records.",
    "stem": "The component that holds information for a single entry in a table is called a:",
    "choices": [
      "Data type",
      "Row",
      "Column",
      "View"
    ],
    "correct": [
      1
    ],
    "type": "single",
    "refs": [
      {
        "source": "a",
        "number": 23,
        "page": "9–10"
      },
      {
        "source": "aa",
        "number": 23,
        "page": "9–10"
      },
      {
        "source": "a",
        "number": 94,
        "page": 44
      },
      {
        "source": "aa",
        "number": 94,
        "page": 44
      },
      {
        "source": "a",
        "number": 123,
        "page": 62
      },
      {
        "source": "aa",
        "number": 123,
        "page": 62
      }
    ]
  },
  {
    "id": "a24",
    "topic": "joins",
    "explanation": "The query lists both tables in FROM without a join condition. It returns every pairing of an employee and a department.",
    "stem": "You execute the following statement:\nSELECT EmployeeID, FirstName, DepartmentName FROM Employee, Department\nThis type of operation is called a/an:",
    "choices": [
      "Intersection",
      "Outer join",
      "Equi-join",
      "Cartesian product"
    ],
    "correct": [
      3
    ],
    "type": "single",
    "refs": [
      {
        "source": "a",
        "number": 24,
        "page": 10
      },
      {
        "source": "aa",
        "number": 24,
        "page": 10
      },
      {
        "source": "i",
        "number": null,
        "page": 23
      }
    ]
  },
  {
    "id": "a25",
    "topic": "sql",
    "explanation": "ALTER TABLE ADD changes the definition of an existing table to add a column. UPDATE changes values in rows.",
    "stem": "Which command should you use to add a column to an existing table?",
    "choices": [
      "MODIFY",
      "ALTER",
      "UPDATE",
      "INSERT",
      "CHANGE"
    ],
    "correct": [
      1
    ],
    "type": "single",
    "refs": [
      {
        "source": "a",
        "number": 25,
        "page": 10
      },
      {
        "source": "aa",
        "number": 25,
        "page": 10
      }
    ]
  },
  {
    "id": "a26",
    "topic": "data",
    "explanation": "IS NOT NULL includes the rows with 33, 0, and 29. Zero is a value. The blank for Plums represents the missing quantity.",
    "stem": "You have the following table definition:\nCREATE TABLE Product\n(ID INTEGER PRIMARY KEY,\nName VARCHAR(20),\nQuantity INTEGER)\nThe Product table contains the following data.\nYou execute the following statement:\nSELECT Name FROM Product WHERE Quantity IS NOT NULL\nHow many rows are returned?",
    "choices": [
      "0",
      "1",
      "2",
      "3",
      "4"
    ],
    "correct": [
      3
    ],
    "type": "single",
    "context": [
      {
        "headers": [
          "ID",
          "Name",
          "Quantity"
        ],
        "rows": [
          [
            "1234",
            "Apples",
            "33"
          ],
          [
            "2615",
            "Oranges",
            "0"
          ],
          [
            "3781",
            "Pears",
            "29"
          ],
          [
            "4589",
            "Plums",
            ""
          ]
        ]
      }
    ],
    "refs": [
      {
        "source": "a",
        "number": 26,
        "page": "10–11"
      },
      {
        "source": "aa",
        "number": 26,
        "page": "10–11"
      }
    ]
  },
  {
    "id": "a27",
    "topic": "queries",
    "explanation": "LIKE matches a character pattern. A wildcard can match characters before or after the one you are looking for.",
    "stem": "You are writing a select statement to find every product whose name contains a specific character.\nWhich keyword should you use in your where clause?",
    "choices": [
      "FIND",
      "BETWEEN",
      "INCLUDES",
      "LIKE"
    ],
    "correct": [
      3
    ],
    "type": "single",
    "refs": [
      {
        "source": "a",
        "number": 27,
        "page": 11
      },
      {
        "source": "aa",
        "number": 27,
        "page": 11
      }
    ]
  },
  {
    "id": "a28",
    "topic": "sql",
    "explanation": "The DELETE targets only the Order table. The WHERE condition selects every Order row with CustomerID 209. The Customer row remains.",
    "stem": "A database contains two tables named Customer and Order.\nYou execute the following statement:\nDELETE FROM Order\nWHERE CustomerID = 209\nWhat is the result?",
    "choices": [
      "The first order for CustomerID 209 is deleted from the Order table.",
      "All orders for CustomerID 209 are deleted from the Order table, and CustomerID 209 is deleted from the\nCustomer table.",
      "All orders for CustomerID 209 are deleted from the Order table.",
      "CustomerID 209 is deleted from the Customer table."
    ],
    "correct": [
      2
    ],
    "type": "single",
    "refs": [
      {
        "source": "a",
        "number": 28,
        "page": "11–12"
      },
      {
        "source": "aa",
        "number": 28,
        "page": "11–12"
      }
    ]
  },
  {
    "id": "a29",
    "topic": "sql",
    "explanation": "UPDATE names the table, SET assigns 43, and WHERE applies the change only to the rows whose description is spoon.",
    "stem": "You have a table named Product. The Product table has columns for ProductDescription and ProductCategory.\nYou need to change the ProductCategory value for all the spoons in the Product table to 43.\nWhich statement should you use?",
    "choices": [
      "UPDATE Product\nSET ProductCategory = 43\nWHERE ProductDescription = 'spoon'",
      "SET Product\nWHERE ProductDescription = 'spoon'\nTO ProductCategory = 43",
      "UPDATE Product\nWHERE ProductDescription = 'spoon'\nSET ProductCategory = 43",
      "SET Product\nTO ProductCategory = 43\nWHERE ProductDescription = 'spoon'"
    ],
    "correct": [
      0
    ],
    "type": "single",
    "codeChoices": true,
    "refs": [
      {
        "source": "a",
        "number": 29,
        "page": 12
      },
      {
        "source": "aa",
        "number": 29,
        "page": 12
      }
    ]
  },
  {
    "id": "a30",
    "topic": "sql",
    "explanation": "UPDATE changes an existing row. INSERT adds a new row, and SELECT reads rows.",
    "stem": "You have a table that contains information about all students in your school.\nWhich SQL keyword should you use to change a student's first name in the table?",
    "choices": [
      "UPDATE",
      "CHANGE",
      "SELECT",
      "INSERT"
    ],
    "correct": [
      0
    ],
    "type": "single",
    "refs": [
      {
        "source": "a",
        "number": 30,
        "page": "12–13"
      },
      {
        "source": "aa",
        "number": 30,
        "page": "12–13"
      },
      {
        "source": "a",
        "number": 132,
        "page": 67
      },
      {
        "source": "aa",
        "number": 132,
        "page": 67
      }
    ]
  },
  {
    "id": "a31",
    "topic": "sql",
    "explanation": "INSERT INTO names the destination, and the SELECT supplies the rows from Employee. The destination is the existing EmployeeCopy table.",
    "stem": "You need to populate a table named EmployeeCopy with data from an existing table named Employee.\nWhich statement should you use?",
    "choices": [
      "SELECT *\nINTO EmployeeCopy\nSELECT *\nFROM Employee",
      "INSERT *\nFROM Employee\nINTO EmployeeCopy",
      "COPY * INTO Employee\nSELECT *\nFROM Employee",
      "INSERT INTO EmployeeCopy\nSELECT *\nFROM Employee"
    ],
    "correct": [
      3
    ],
    "type": "single",
    "codeChoices": true,
    "refs": [
      {
        "source": "a",
        "number": 31,
        "page": 13
      },
      {
        "source": "aa",
        "number": 31,
        "page": 13
      }
    ]
  },
  {
    "id": "a32",
    "topic": "joins",
    "explanation": "The SELECT inside the parentheses is a subquery. It obtains the employee’s DepartmentID for the outer query.",
    "stem": "You execute the following statement:\nThis statement is an example of a/an:",
    "choices": [
      "Subquery",
      "Union",
      "Outer join",
      "Cartesian product"
    ],
    "correct": [
      0
    ],
    "type": "single",
    "context": [
      {
        "code": "SELECT DepartmentName\nFROM Department\nWHERE DepartmentID =\n  (SELECT DepartmentID\n   FROM Employee\n   WHERE EmployeeID = 1234)"
      }
    ],
    "refs": [
      {
        "source": "a",
        "number": 32,
        "page": 14
      },
      {
        "source": "aa",
        "number": 32,
        "page": 14
      }
    ]
  },
  {
    "id": "a33",
    "topic": "queries",
    "explanation": "WHERE filters individual rows by a condition. ORDER BY sorts the rows that are returned.",
    "stem": "Which keyword would you use in a select statement to return rows that meet a specific condition?",
    "choices": [
      "WHERE",
      "UNION",
      "ORDER BY",
      "FROM"
    ],
    "correct": [
      0
    ],
    "type": "single",
    "refs": [
      {
        "source": "a",
        "number": 33,
        "page": 14
      },
      {
        "source": "aa",
        "number": 33,
        "page": 14
      },
      {
        "source": "a",
        "number": 83,
        "page": 36
      },
      {
        "source": "aa",
        "number": 83,
        "page": 36
      }
    ]
  },
  {
    "id": "a34",
    "topic": "queries",
    "explanation": "COUNT(*) counts all rows in Employee. SELECT * returns the rows, and SUM is for adding values.",
    "stem": "You have a table named Employee that includes the following columns:\nEmployeeID\nEmployeeName\nWhich statement should you use to return the number of rows in the table?",
    "choices": [
      "SELECT *\nFROM Employee",
      "SELECT SUM(*)\nFROM Employee",
      "SELECT COUNT(rows)\nFROM Employee",
      "SELECT COUNT(*)\nFROM Employee"
    ],
    "correct": [
      3
    ],
    "type": "single",
    "codeChoices": true,
    "refs": [
      {
        "source": "a",
        "number": 34,
        "page": "14–15"
      },
      {
        "source": "aa",
        "number": 34,
        "page": "14–15"
      },
      {
        "source": "i",
        "number": null,
        "page": 21
      }
    ]
  },
  {
    "id": "a35",
    "topic": "queries",
    "explanation": "The quantities 33, 20, and 51 pass WHERE Quantity > 18. The value 17 does not, so COUNT(*) returns 3.",
    "stem": "The Product table contains the following data.\nYou execute the following statement:\nSELECT COUNT(*)\nFROM Product WHERE Quantity > 18\nWhat is the value returned by this statement?",
    "choices": [
      "1",
      "2",
      "3",
      "4"
    ],
    "correct": [
      2
    ],
    "type": "single",
    "context": [
      {
        "headers": [
          "ID",
          "Name",
          "Quantity"
        ],
        "rows": [
          [
            "1234",
            "Spoon",
            "33"
          ],
          [
            "2615",
            "Fork",
            "17"
          ],
          [
            "3781",
            "Plate",
            "20"
          ],
          [
            "4589",
            "Cup",
            "51"
          ]
        ]
      }
    ],
    "refs": [
      {
        "source": "a",
        "number": 35,
        "page": "15–16"
      },
      {
        "source": "aa",
        "number": 35,
        "page": "15–16"
      }
    ]
  },
  {
    "id": "a36",
    "topic": "sql",
    "explanation": "DROP TABLE removes the table definition and its rows. DELETE removes rows while the table definition remains.",
    "stem": "Which command should you use to remove a table from a database?",
    "choices": [
      "REMOVE TABLE",
      "UPDATE TABLE",
      "DROP TABLE",
      "DELETE TABLE"
    ],
    "correct": [
      2
    ],
    "type": "single",
    "refs": [
      {
        "source": "a",
        "number": 36,
        "page": 16
      },
      {
        "source": "aa",
        "number": 36,
        "page": 16
      },
      {
        "source": "a",
        "number": 110,
        "page": "53–54"
      },
      {
        "source": "aa",
        "number": 110,
        "page": "53–54"
      }
    ]
  },
  {
    "id": "a37",
    "topic": "data",
    "explanation": "One row represents one student. Put each contact attribute in its own column.",
    "stem": "You need to store the contact information for each student in your school database.\nYou should store each student's information in a:",
    "choices": [
      "Stored procedure",
      "Function",
      "Row",
      "Variable"
    ],
    "correct": [
      2
    ],
    "type": "single",
    "refs": [
      {
        "source": "a",
        "number": 37,
        "page": 16
      },
      {
        "source": "aa",
        "number": 37,
        "page": 16
      }
    ]
  },
  {
    "id": "a38",
    "topic": "sql",
    "explanation": "Data definition language includes CREATE, ALTER, and DROP. These statements change database structure.",
    "stem": "Which category of SQL statements is used to add, remove, and modify database structures?",
    "choices": [
      "Data access language (DAL)",
      "Data manipulation language (DML)",
      "Data control language (DCL)",
      "Data definition language (DDL)"
    ],
    "correct": [
      3
    ],
    "type": "single",
    "refs": [
      {
        "source": "a",
        "number": 38,
        "page": 16
      },
      {
        "source": "aa",
        "number": 38,
        "page": 16
      }
    ]
  },
  {
    "id": "a39",
    "topic": "joins",
    "explanation": "An outer join can retain every customer, including customers with no matching order. An inner join only retains matches.",
    "stem": "You have a Customer table and an Order table. You join the Customer table with the Order table by using the\nCustomerID column.\nThe results include:\nAll customers and their orders\nCustomers who have no orders\nWhich type of join do these results represent?",
    "choices": [
      "Complete join",
      "Partial join",
      "Inner join",
      "Outer join"
    ],
    "correct": [
      3
    ],
    "type": "single",
    "refs": [
      {
        "source": "a",
        "number": 39,
        "page": "16–17"
      },
      {
        "source": "aa",
        "number": 39,
        "page": "16–17"
      }
    ]
  },
  {
    "id": "a40",
    "topic": "data",
    "explanation": "Tables persist rows and columns. Queries retrieve or manipulate data, and data types describe column values.",
    "stem": "Data in a database is stored in:",
    "choices": [
      "Tables",
      "Queries",
      "Data types",
      "Stored procedures"
    ],
    "correct": [
      0
    ],
    "type": "single",
    "refs": [
      {
        "source": "a",
        "number": 40,
        "page": 17
      },
      {
        "source": "aa",
        "number": 40,
        "page": 17
      },
      {
        "source": "a",
        "number": 118,
        "page": 59
      },
      {
        "source": "aa",
        "number": 118,
        "page": 59
      }
    ]
  },
  {
    "id": "a41",
    "topic": "sql",
    "explanation": "DELETE without a WHERE clause applies to every row. The FirstName values have no bearing on which rows are deleted.",
    "stem": "You have a table named Student that contains 100 rows. Some of the rows have a NULL value in the\nFirstName column.\nYou execute the following statement:\nDELETE FROM Student\nWhat is the result?",
    "choices": [
      "All rows in the table will be deleted.",
      "All rows containing a NULL value in the FirstName column will be deleted.",
      "You will receive an error message.",
      "All rows and the table definition will be deleted."
    ],
    "correct": [
      0
    ],
    "type": "single",
    "refs": [
      {
        "source": "a",
        "number": 41,
        "page": 17
      },
      {
        "source": "aa",
        "number": 41,
        "page": 17
      },
      {
        "source": "i",
        "number": 32,
        "page": 29
      }
    ]
  },
  {
    "id": "a42",
    "topic": "security",
    "explanation": "A role groups permissions so the same set can be assigned to multiple users.",
    "stem": "You need to establish a set of permissions that you can routinely assign to new users.\nWhat should you create?",
    "choices": [
      "Resource",
      "Group",
      "List",
      "Role"
    ],
    "correct": [
      3
    ],
    "type": "single",
    "refs": [
      {
        "source": "a",
        "number": 42,
        "page": "17–18"
      },
      {
        "source": "aa",
        "number": 42,
        "page": "17–18"
      }
    ]
  },
  {
    "id": "a43",
    "topic": "security",
    "explanation": "Restoring applies a saved backup to recover database contents.",
    "stem": "Which database term is used to describe the process of applying a backup to a damaged or corrupt database?",
    "choices": [
      "Recover",
      "Restore",
      "Commit",
      "Attach"
    ],
    "correct": [
      1
    ],
    "type": "single",
    "refs": [
      {
        "source": "a",
        "number": 43,
        "page": 18
      },
      {
        "source": "aa",
        "number": 43,
        "page": 18
      },
      {
        "source": "a",
        "number": 113,
        "page": 55
      },
      {
        "source": "aa",
        "number": 113,
        "page": 55
      }
    ]
  },
  {
    "id": "a44",
    "topic": "security",
    "explanation": "REVOKE SELECT ON Customer FROM User1 removes the grant to read Customer from that user. SELECT is the permission being revoked.",
    "stem": "You need to disable User1's access to view the data in the Customer table.\nWhich statement should you use?",
    "choices": [
      "REMOVE User1\nFROM Customer",
      "REMOVE SELECT ON Customer\nFROM User1",
      "REVOKE SELECT ON Customer\nFROM User1",
      "REVOKE User1\nFROM Customer"
    ],
    "correct": [
      2
    ],
    "type": "single",
    "codeChoices": true,
    "refs": [
      {
        "source": "a",
        "number": 44,
        "page": 18
      },
      {
        "source": "aa",
        "number": 44,
        "page": 18
      },
      {
        "source": "i",
        "number": 27,
        "page": 28
      }
    ]
  },
  {
    "id": "a45",
    "topic": "design",
    "explanation": "Denormalization trades extra redundancy for faster reads, for example by combining data to reduce joins.",
    "stem": "Denormalization is performed in order to:",
    "choices": [
      "Reduce redundancy.",
      "Eliminate repeating groups.",
      "Create smaller tables.",
      "Improve query performance."
    ],
    "correct": [
      3
    ],
    "type": "single",
    "refs": [
      {
        "source": "a",
        "number": 45,
        "page": 19
      },
      {
        "source": "aa",
        "number": 45,
        "page": 19
      },
      {
        "source": "a",
        "number": 109,
        "page": 53
      },
      {
        "source": "aa",
        "number": 109,
        "page": 53
      }
    ]
  },
  {
    "id": "a46",
    "topic": "objects",
    "explanation": "An index on ProductID can speed lookup of a matching row. A cursor works through results row by row.",
    "stem": "You have a table named Product that contains one million rows.\nYou need to search for product information in the Product table by using the product's unique ID.\nWhat will make this type of search more efficient?",
    "choices": [
      "A cursor",
      "A subquery",
      "A trigger",
      "An index"
    ],
    "correct": [
      3
    ],
    "type": "single",
    "refs": [
      {
        "source": "a",
        "number": 46,
        "page": 19
      },
      {
        "source": "aa",
        "number": 46,
        "page": 19
      }
    ]
  },
  {
    "id": "a47",
    "topic": "keys",
    "explanation": "ProductID 3296 already exists, so the INSERT violates the primary key. CategoryID 4444 is already used by an existing row.",
    "stem": "You have a table named Product that contains the following data.\nThe ProductID column is the primary key. The CategoryID column is a foreign key to a separate table named\nCategory.\nYou execute the following statement:\nINSERT INTO Product\nVALUES (3296, 'Table', 4444)\nWhat is the result?",
    "choices": [
      "a foreign key constraint violation",
      "a syntax error",
      "a new row in the Product table",
      "a primary key constraint violation",
      "a new row in the Category table"
    ],
    "correct": [
      3
    ],
    "type": "single",
    "context": [
      {
        "headers": [
          "ProductID",
          "ProductName",
          "CategoryID"
        ],
        "rows": [
          [
            "3296",
            "Spoon",
            "2222"
          ],
          [
            "1114",
            "Chair",
            "4444"
          ]
        ]
      }
    ],
    "refs": [
      {
        "source": "a",
        "number": 47,
        "page": "19–20"
      },
      {
        "source": "aa",
        "number": 47,
        "page": "19–20"
      }
    ]
  },
  {
    "id": "a49",
    "topic": "objects",
    "explanation": "A function returns a value, which can be scalar or a table. A stored procedure executes statements and does not have the same return-value requirement.",
    "stem": "One difference between a function and a stored procedure is that a function:",
    "choices": [
      "Must be called from a trigger.",
      "Must return a value.",
      "Cannot contain a transaction.",
      "Cannot accept parameters."
    ],
    "correct": [
      1
    ],
    "type": "single",
    "refs": [
      {
        "source": "a",
        "number": 49,
        "page": 20
      },
      {
        "source": "aa",
        "number": 49,
        "page": 20
      }
    ]
  },
  {
    "id": "a50",
    "topic": "objects",
    "explanation": "The SELECT defines which rows and columns the view presents. WHERE is needed only if the view must filter rows.",
    "stem": "Which keyword must be included in a create view statement?",
    "choices": [
      "WHERE",
      "ORDER BY",
      "UPDATE",
      "SELECT"
    ],
    "correct": [
      3
    ],
    "type": "single",
    "refs": [
      {
        "source": "a",
        "number": 50,
        "page": "20–21"
      },
      {
        "source": "aa",
        "number": 50,
        "page": "20–21"
      }
    ]
  },
  {
    "id": "a51",
    "topic": "sql",
    "explanation": "ALTER TABLE with ADD changes Customer’s definition to include District. The other options use MODIFY TABLE or omit ADD.",
    "stem": "You have a table named Customer. You need to add a new column named District.\nWhich statement should you use?",
    "choices": [
      "MODIFY TABLE Customer ADD\n(District INTEGER)",
      "ALTER TABLE Customer MODIFY\n(District INTEGER)",
      "MODIFY TABLE Customer\n(District INTEGER)",
      "ALTER TABLE Customer ADD\n(District INTEGER)"
    ],
    "correct": [
      3
    ],
    "type": "single",
    "codeChoices": true,
    "refs": [
      {
        "source": "a",
        "number": 51,
        "page": 21
      },
      {
        "source": "aa",
        "number": 51,
        "page": 21
      },
      {
        "source": "i",
        "number": 12,
        "page": 26
      }
    ]
  },
  {
    "id": "a52",
    "topic": "sql",
    "explanation": "DROP VIEW removes the named view definition. DROP needs the object type in this statement.",
    "stem": "You need to remove a view named EmployeeView from your database.\nWhich statement should you use?",
    "choices": [
      "DELETE VIEW EmployeeView",
      "DELETE EmployeeView",
      "DROP EmployeeView",
      "DROP VIEW EmployeeView"
    ],
    "correct": [
      3
    ],
    "type": "single",
    "refs": [
      {
        "source": "a",
        "number": 52,
        "page": 21
      },
      {
        "source": "aa",
        "number": 52,
        "page": 21
      }
    ]
  },
  {
    "id": "a53",
    "topic": "objects",
    "explanation": "A stored procedure is a named group of SQL statements that can be executed in the database.",
    "stem": "A named group of SQL statements that can be executed in a database is called a:",
    "choices": [
      "Subroutine",
      "Formula",
      "Stored procedure",
      "Method"
    ],
    "correct": [
      2
    ],
    "type": "single",
    "refs": [
      {
        "source": "a",
        "number": 53,
        "page": 22
      },
      {
        "source": "aa",
        "number": 53,
        "page": 22
      }
    ]
  },
  {
    "id": "a54",
    "topic": "objects",
    "explanation": "A view can expose selected columns or rows from a table. Its query defines what users see. Foreign keys enforce references between tables.",
    "stem": "A view can be used to:",
    "choices": [
      "Save an extra copy of data stored in a separate table.",
      "Limit access to specific rows or columns of data in a table.",
      "Ensure referential integrity.",
      "Save historical data before deleting it from the base table."
    ],
    "correct": [
      1
    ],
    "type": "single",
    "refs": [
      {
        "source": "a",
        "number": 54,
        "page": 22
      },
      {
        "source": "aa",
        "number": 54,
        "page": 22
      }
    ]
  },
  {
    "id": "a55",
    "topic": "sql",
    "explanation": "UPDATE changes data in rows of a table. Users and roles relate to access, and a trigger responds to a database event.",
    "stem": "On which database structure does an update statement operate?",
    "choices": [
      "Table",
      "User",
      "Trigger",
      "Role"
    ],
    "correct": [
      0
    ],
    "type": "single",
    "refs": [
      {
        "source": "a",
        "number": 55,
        "page": 22
      },
      {
        "source": "aa",
        "number": 55,
        "page": 22
      }
    ]
  },
  {
    "id": "a56",
    "topic": "queries",
    "explanation": "SELECT returns the name and price, and ORDER BY Price DESC puts the highest prices first. ASC would start with the lowest.",
    "stem": "You need to list the name and price of each product, sorted by price from highest to lowest. Which statement should you use?",
    "choices": [
      "SELECT Name, Price\nFROM Product\nORDER BY Price DESC",
      "SELECT Name, Price\nFROM Product\nORDER BY Price ASC",
      "SELECT Name, BOTTOM Price\nFROM Product",
      "SELECT Name, TOP Price\nFROM Product"
    ],
    "correct": [
      0
    ],
    "type": "single",
    "codeChoices": true,
    "refs": [
      {
        "source": "a",
        "number": 56,
        "page": "22–23"
      },
      {
        "source": "aa",
        "number": 56,
        "page": "22–23"
      }
    ]
  },
  {
    "id": "a57",
    "topic": "keys",
    "explanation": "A configured cascade delete removes child OrderItem rows when their parent Order row is deleted.",
    "stem": "You delete rows in a table named Order. The corresponding rows in the OrderItem table are automatically deleted. This process is an example of a/an:",
    "choices": [
      "Inherited delete",
      "Cascade delete",
      "Functional delete",
      "Waterfall delete",
      "Domino delete"
    ],
    "correct": [
      1
    ],
    "type": "single",
    "refs": [
      {
        "source": "a",
        "number": 57,
        "page": 23
      },
      {
        "source": "aa",
        "number": 57,
        "page": 23
      },
      {
        "source": "i",
        "number": 25,
        "page": 28
      }
    ]
  },
  {
    "id": "a58",
    "topic": "data",
    "explanation": "IS NULL tests for a missing phone number. IS NOT NULL would select rows with a phone number, while equals tests compare against a value.",
    "stem": "Which statement deletes the rows where the employee's phone number is not entered?",
    "choices": [
      "DELETE FROM Employee\nWHERE Phone IS NULL",
      "DELETE FROM Employee\nWHERE Phone IS NOT NULL",
      "DELETE FROM Employee\nWHERE Phone = '%'",
      "DELETE FROM Employee\nWHERE Phone = NULLABLE"
    ],
    "correct": [
      0
    ],
    "type": "single",
    "codeChoices": true,
    "refs": [
      {
        "source": "a",
        "number": 58,
        "page": "23–24"
      },
      {
        "source": "aa",
        "number": 58,
        "page": "23–24"
      }
    ]
  },
  {
    "id": "a59",
    "topic": "sql",
    "explanation": "Each INSERT names the target columns and provides the values in the same order. The two statements create separate Book and Movie rows.",
    "stem": "You need to insert two new products into the Product table. The first product is named Book and has an ID of\n125. The second product is named Movie and has an ID of 126.\nWhich statement should you use?",
    "choices": [
      "INSERT INTO Product\nVALUES (ID = 125, 126) (Name = 'Book', 'Movie')",
      "INSERT INTO Product (ID, Name)\nVALUES (125, 'Book')\n\nINSERT INTO Product (ID, Name)\nVALUES (126, 'Movie')",
      "INSERT 125, 126, 'Book', 'Movie'\nINTO Product",
      "INSERT NEW ID = 125 AND 126, Name = 'Book' AND 'Movie'\nINTO Product",
      "INSERT NEW ID = 125, Name = 'Book'\nINTO Product\n\nINSERT NEW ID = 126, Name = 'Movie'\nINTO Product"
    ],
    "correct": [
      1
    ],
    "type": "single",
    "codeChoices": true,
    "refs": [
      {
        "source": "a",
        "number": 59,
        "page": "24–25"
      },
      {
        "source": "aa",
        "number": 59,
        "page": "24–25"
      }
    ]
  },
  {
    "id": "a60",
    "topic": "queries",
    "explanation": "The asterisk in SELECT * requests every column in the named table.",
    "stem": "You have a table named Employee that includes four columns.\nYou execute the following statement:\nSELECT *\nFROM Employee\nWhich columns are returned?",
    "choices": [
      "all columns",
      "only the last column",
      "only the first column",
      "only the first and last columns"
    ],
    "correct": [
      0
    ],
    "type": "single",
    "refs": [
      {
        "source": "a",
        "number": 60,
        "page": 25
      },
      {
        "source": "aa",
        "number": 60,
        "page": 25
      }
    ]
  },
  {
    "id": "a61",
    "topic": "data",
    "explanation": "A column definition needs a name and data type. Keys and indexes can be added when the design calls for them.",
    "stem": "Which two elements are required to define a column? (Choose two.)",
    "choices": [
      "A name",
      "A key",
      "An index",
      "A data type"
    ],
    "correct": [
      0,
      3
    ],
    "type": "multiple",
    "refs": [
      {
        "source": "a",
        "number": 61,
        "page": 26
      },
      {
        "source": "aa",
        "number": 61,
        "page": 26
      }
    ]
  },
  {
    "id": "a62",
    "topic": "data",
    "explanation": "The data type determines how a value is represented and how much space is allocated for it.",
    "stem": "What defines the amount of storage space that is allocated to a value in a column?",
    "choices": [
      "format",
      "key",
      "data type",
      "validator"
    ],
    "correct": [
      2
    ],
    "type": "single",
    "refs": [
      {
        "source": "a",
        "number": 62,
        "page": 26
      },
      {
        "source": "aa",
        "number": 62,
        "page": 26
      },
      {
        "source": "a",
        "number": 136,
        "page": 69
      },
      {
        "source": "aa",
        "number": 136,
        "page": 69
      }
    ]
  },
  {
    "id": "a63",
    "topic": "data",
    "explanation": "Every account number has a fixed width of five characters, including a letter. CHAR fits this format.",
    "stem": "You are creating a table to store customer data. The AccountNumber column uses values that always consist of one letter and four digits. Which data type should you use for the AccountNumber column?",
    "choices": [
      "CHAR",
      "BYTE",
      "DOUBLE",
      "SMALLINT"
    ],
    "correct": [
      0
    ],
    "type": "single",
    "refs": [
      {
        "source": "a",
        "number": 63,
        "page": 26
      },
      {
        "source": "aa",
        "number": 63,
        "page": 26
      }
    ]
  },
  {
    "id": "a64",
    "topic": "sql",
    "explanation": "UPDATE changes column values in existing rows. DELETE removes rows. Both can use WHERE to target a subset.",
    "stem": "What is one difference between an update statement and a delete statement?",
    "choices": [
      "An update statement can change only one row.",
      "A delete statement cannot use a where clause.",
      "An update statement does not remove rows from a table.",
      "A delete statement works only within a stored procedure."
    ],
    "correct": [
      2
    ],
    "type": "single",
    "refs": [
      {
        "source": "a",
        "number": 64,
        "page": 26
      },
      {
        "source": "aa",
        "number": 64,
        "page": 26
      }
    ]
  },
  {
    "id": "a65",
    "topic": "keys",
    "explanation": "A foreign key on Employee checks that its DepartmentID references an existing Department row.",
    "stem": "You have a Department table and an Employee table in your database.\nYou need to ensure that an employee can be assigned to only an existing department.\nWhat should you apply to the Employee table?",
    "choices": [
      "A primary key",
      "An index",
      "A foreign key",
      "A unique constraint",
      "A data type"
    ],
    "correct": [
      2
    ],
    "type": "single",
    "refs": [
      {
        "source": "a",
        "number": 65,
        "page": 27
      },
      {
        "source": "aa",
        "number": 65,
        "page": 27
      }
    ]
  },
  {
    "id": "a66",
    "topic": "data",
    "explanation": "Each student is one row and the three named attributes are columns. That yields 100 rows and three columns.",
    "stem": "You need to store the first name, last name, and student ID for 100 students.\nThis information will be stored in a table as:",
    "choices": [
      "100 items and three cells.",
      "100 rows and three columns.",
      "three rows and 100 columns.",
      "three items and 100 cells."
    ],
    "correct": [
      1
    ],
    "type": "single",
    "refs": [
      {
        "source": "a",
        "number": 66,
        "page": 27
      },
      {
        "source": "aa",
        "number": 66,
        "page": 27
      }
    ]
  },
  {
    "id": "a67",
    "topic": "sql",
    "explanation": "INSERT adds rows, DELETE removes rows, and UPDATE changes rows. COMMIT completes a transaction.",
    "stem": "What are three valid data manipulation language (DML) commands? (Choose three.)",
    "choices": [
      "INSERT",
      "COMMIT",
      "DELETE",
      "OUTPUT",
      "UPDATE"
    ],
    "correct": [
      0,
      2,
      4
    ],
    "type": "multiple",
    "refs": [
      {
        "source": "a",
        "number": 67,
        "page": "27–28"
      },
      {
        "source": "aa",
        "number": 67,
        "page": "27–28"
      }
    ]
  },
  {
    "id": "a68",
    "topic": "security",
    "explanation": "WITH GRANT OPTION lets the recipient grant the assigned permission to another user. The study guide identifies the printed answer as incorrect.",
    "stem": "You assign User1 a set of permissions that include the WITH GRANT OPTION.\nThe WITH GRANT OPTION enables User1 to:",
    "choices": [
      "request a log of permission use.",
      "delegate permissions to other users.",
      "create new database users.",
      "view other users' permissions."
    ],
    "correct": [
      1
    ],
    "type": "single",
    "refs": [
      {
        "source": "a",
        "number": 68,
        "page": 28
      },
      {
        "source": "aa",
        "number": 68,
        "page": 28
      }
    ]
  },
  {
    "id": "a69",
    "topic": "objects",
    "explanation": "A clustered index organizes the table data by its index key. The study guide and the clustered-index diagram in Q87 resolve the conflicting printed key.",
    "stem": "Which type of index changes the order in which the data is stored in a table?",
    "choices": [
      "non-sequential",
      "sequential",
      "non-clustered",
      "clustered"
    ],
    "correct": [
      3
    ],
    "type": "single",
    "refs": [
      {
        "source": "a",
        "number": 69,
        "page": 28
      },
      {
        "source": "aa",
        "number": 69,
        "page": 28
      }
    ]
  },
  {
    "id": "a70",
    "topic": "keys",
    "explanation": "A foreign key is a table constraint. Use ALTER TABLE to change the table and drop that constraint.",
    "stem": "Which statement should you use to remove a foreign key?",
    "choices": [
      "ALTER TABLE",
      "DELETE TABLE",
      "DELETE FOREIGN KEY",
      "ALTER FOREIGN KEY"
    ],
    "correct": [
      0
    ],
    "type": "single",
    "refs": [
      {
        "source": "a",
        "number": 70,
        "page": 28
      },
      {
        "source": "aa",
        "number": 70,
        "page": 28
      }
    ]
  },
  {
    "id": "a71",
    "topic": "design",
    "explanation": "First normal form uses one value per field and excludes repeating groups, such as multiple numbered language columns in one record.",
    "stem": "First normal form requires that a database excludes:",
    "choices": [
      "Foreign keys",
      "Composite keys",
      "Duplicate rows",
      "Repeating groups"
    ],
    "correct": [
      3
    ],
    "type": "single",
    "refs": [
      {
        "source": "a",
        "number": 71,
        "page": 29
      },
      {
        "source": "aa",
        "number": 71,
        "page": 29
      },
      {
        "source": "a",
        "number": 128,
        "page": "64–65"
      },
      {
        "source": "aa",
        "number": 128,
        "page": "64–65"
      }
    ]
  },
  {
    "id": "a72",
    "topic": "security",
    "explanation": "A transaction groups the work into one unit. When it rolls back, it undoes the partial deletion, including the first 40 rows.",
    "stem": "You execute a statement inside a transaction to delete 100 rows from a table. The transaction fails after only 40 rows are deleted.\nWhat is the result in the database?",
    "choices": [
      "The table will be corrupted.",
      "Forty (40) rows will be deleted from the table.",
      "The transaction will restart.",
      "No rows will be deleted from the table."
    ],
    "correct": [
      3
    ],
    "type": "single",
    "refs": [
      {
        "source": "a",
        "number": 72,
        "page": 29
      },
      {
        "source": "aa",
        "number": 72,
        "page": 29
      }
    ]
  },
  {
    "id": "a73",
    "topic": "sql",
    "explanation": "SET assigns the new value in an UPDATE. A WHERE condition identifies the specific product to change.",
    "stem": "You have a table that contains product IDs and product names.\nYou need to write an UPDATE statement to change the name of a specific product to glass.\nWhat should you include in the update statement?",
    "choices": [
      "SET ProduetName = 'glass'",
      "LET ProduetName = 'glass'",
      "EXEC ProduetName = 'glass'",
      "ASSIGN ProduetName = 'glass'"
    ],
    "correct": [
      0
    ],
    "type": "single",
    "refs": [
      {
        "source": "a",
        "number": 73,
        "page": 29
      },
      {
        "source": "aa",
        "number": 73,
        "page": 29
      }
    ]
  },
  {
    "id": "a74",
    "topic": "sql",
    "explanation": "DELETE FROM names Customer as the target and WHERE limits the operation to CustomerID 12345.",
    "stem": "Your database contains a table named Customer.\nYou need to delete the record from the Customer table that has a CustomerID of 12345.\nWhich statement should you use?",
    "choices": [
      "UPDATE Customer\nDELETE *\nWHERE CustomerID = 12345",
      "DELETE CustomerID\nFROM Customer\nWHERE CustomerID = 12345",
      "UPDATE CustomerID\nFROM Customer\nDELETE *\nWHERE CustomerID = 12345",
      "DELETE FROM Customer\nWHERE CustomerID = 12345"
    ],
    "correct": [
      3
    ],
    "type": "single",
    "codeChoices": true,
    "refs": [
      {
        "source": "a",
        "number": 74,
        "page": 30
      },
      {
        "source": "aa",
        "number": 74,
        "page": 30
      }
    ]
  },
  {
    "id": "a75",
    "topic": "sql",
    "explanation": "INSERT adds rows to a table. A stored procedure can execute INSERT, but the target object here is a table.",
    "stem": "On which database structure does an insert statement operate?",
    "choices": [
      "Role",
      "Trigger",
      "User",
      "Stored procedure",
      "Table"
    ],
    "correct": [
      4
    ],
    "type": "single",
    "refs": [
      {
        "source": "a",
        "number": 75,
        "page": "30–31"
      },
      {
        "source": "aa",
        "number": 75,
        "page": "30–31"
      }
    ]
  },
  {
    "id": "a76",
    "topic": "sql",
    "explanation": "WHERE selects the row or rows for the specific ProductID. GROUP BY and HAVING work with grouped results.",
    "stem": "You have a table of products with fields for ProductID, Name, and Price.\nYou need to write an UPDATE statement that sets the value in the InStock field to Yes for a specific ProductID.\nWhich clause should you use in your update statement?",
    "choices": [
      "THAT",
      "WHERE",
      "GROUP BY",
      "HAVING"
    ],
    "correct": [
      1
    ],
    "type": "single",
    "refs": [
      {
        "source": "a",
        "number": 76,
        "page": 31
      },
      {
        "source": "aa",
        "number": 76,
        "page": 31
      }
    ]
  },
  {
    "id": "a77",
    "topic": "sql",
    "explanation": "List ProductID and Name after the table name, then give 12345 and 'Plate' in the same order in VALUES.",
    "stem": "You have the following table definition:\nCREATE TABLE Product\n(ProductID INTEGER,\nName VARCHAR(20))\nYou need to insert a new product. The product's name is Plate and the product's ID is 12345.\nWhich statement should you use?",
    "choices": [
      "INSERT INTO Product\nVALUES (ProductID = 12345, Name = 'Plate')",
      "INSERT NEW ProductID = 12345, Name = 'Plate'\nINTO Product",
      "INSERT 12345, 'Plate'\nINTO Product",
      "INSERT INTO Product (ProductID, Name)\nVALUES (12345, 'Plate')"
    ],
    "correct": [
      3
    ],
    "type": "single",
    "codeChoices": true,
    "refs": [
      {
        "source": "a",
        "number": 77,
        "page": "31–32"
      },
      {
        "source": "aa",
        "number": 77,
        "page": "31–32"
      }
    ]
  },
  {
    "id": "a78",
    "type": "truefalse",
    "topic": "security",
    "stem": "For each statement, select Yes or No.",
    "rows": [
      "A full database backup is a copy of all of the data in the entire database.",
      "A transaction log backup backs up all the data in the database.",
      "A differential backup copies only data that was changed before the last full backup.",
      "A file or filegroup restore specifies a portion of the database to recover."
    ],
    "choices": [
      "Yes",
      "No"
    ],
    "correct": [
      0,
      1,
      1,
      0
    ],
    "explanation": "A full backup covers the whole database. A log backup captures the transaction log. A differential covers changes since the last full backup, and a file or filegroup restore targets only part of the database.",
    "fixed": true,
    "truth": true,
    "refs": [
      {
        "source": "a",
        "number": 78,
        "page": 32
      },
      {
        "source": "aa",
        "number": 78,
        "page": 32
      }
    ]
  },
  {
    "id": "a80",
    "topic": "queries",
    "explanation": "A row must pass both filters. Sedan, Minivan, Hatchback, and SUV are neither from the USA nor black. Four rows qualify.",
    "stem": "You have the database table named Cars as defined below:\nYou have the following Structured Query Language (SQL) statement. How many rows are returned by the SQL statement?",
    "choices": [
      "4",
      "5",
      "6",
      "7"
    ],
    "correct": [
      0
    ],
    "type": "single",
    "context": [
      {
        "headers": [
          "Type",
          "Color",
          "Origin"
        ],
        "rows": [
          [
            "Sedan",
            "Red",
            "Japan"
          ],
          [
            "Truck",
            "Red",
            "USA"
          ],
          [
            "Minivan",
            "Silver",
            "Japan"
          ],
          [
            "Hatchback",
            "Red",
            "Japan"
          ],
          [
            "Compact",
            "Black",
            "Japan"
          ],
          [
            "SUV",
            "Silver",
            "Germany"
          ],
          [
            "Convertible",
            "Black",
            "USA"
          ],
          [
            "Hybrid",
            "Black",
            "Germany"
          ]
        ]
      },
      {
        "code": "SELECT *\nFROM Cars c\nWHERE c.Origin <> 'USA' AND c.Color <> 'Black'"
      }
    ],
    "refs": [
      {
        "source": "a",
        "number": 80,
        "page": "33–34"
      },
      {
        "source": "aa",
        "number": 80,
        "page": "33–34"
      }
    ]
  },
  {
    "id": "a81",
    "topic": "queries",
    "explanation": "SELECT Name limits the output to the requested column. The table is SongInformation and CDSold > 1000 excludes exactly 1000.",
    "stem": "You have a database table named SongInformation as defined below:\nYou need to create a Structured Query Language (SQL) query to retrieve only the names of songs that sold more than 1000 compact discs (CDs).\nWhich query should you use?",
    "choices": [
      "SELECT Name\nFROM SongInformation\nWHERE CDSold > 1000",
      "SELECT Name\nFROM CDSold\nWHERE CDSold > 1000",
      "SELECT *\nFROM SongInformation\nWHERE CDSold = 1000",
      "SELECT *\nFROM SongInformation"
    ],
    "correct": [
      0
    ],
    "type": "single",
    "context": [
      {
        "headers": [
          "Column",
          "Data type"
        ],
        "rows": [
          [
            "Name",
            "VARCHAR(255)"
          ],
          [
            "Singer",
            "VARCHAR(255)"
          ],
          [
            "YearWritten",
            "DATE"
          ],
          [
            "CDsSold",
            "INT"
          ]
        ]
      }
    ],
    "codeChoices": true,
    "refs": [
      {
        "source": "a",
        "number": 81,
        "page": "34–35"
      },
      {
        "source": "aa",
        "number": 81,
        "page": "34–35"
      }
    ]
  },
  {
    "id": "a82",
    "topic": "sql",
    "explanation": "UPDATE Volunteer identifies the table. SET changes GivenName, and WHERE limits the change to Tia. The printed Q82 key points to a SET statement that cannot do the update.",
    "stem": "You accept an IT internship at a local charity. The charity asks you to keep a record of its volunteers by using a database table named Volunteer.\nThe table has the following columns and rows:\nWhen volunteer information changes, you must update the table.\nYou need to change Tia's name to Kimberly.\nWhich statement should you choose?",
    "choices": [
      "SET GivenName = 'Kimberly'\nFROM Volunteer\nWHERE GivenName = 'Tia'",
      "SET Volunteer\nTO GivenName = 'Kimberly'\nWHERE GivenName = 'Tia'",
      "UPDATE GivenName = 'Kimberly'\nFROM Volunteer\nWHERE GivenName = 'Tia'",
      "UPDATE Volunteer\nSET GivenName = 'Kimberly'\nWHERE GivenName = 'Tia'"
    ],
    "correct": [
      3
    ],
    "type": "single",
    "context": [
      {
        "headers": [
          "Id",
          "GivenName"
        ],
        "rows": [
          [
            "1",
            "Tia"
          ],
          [
            "2",
            "Susana"
          ],
          [
            "3",
            "Joey"
          ]
        ]
      }
    ],
    "codeChoices": true,
    "refs": [
      {
        "source": "a",
        "number": 82,
        "page": "35–36"
      },
      {
        "source": "aa",
        "number": 82,
        "page": "35–36"
      },
      {
        "source": "i",
        "number": 32,
        "page": 12
      }
    ]
  },
  {
    "id": "a84",
    "topic": "joins",
    "explanation": "UNION combines two compatible result sets into one set. It removes duplicate result rows. A JOIN instead relates rows across tables.",
    "stem": "You need to combine the results of two queries into a single result that contains all of the rows from both queries.\nWhich Structured Query Language (SQL) statement should you use?",
    "choices": [
      "TRUNCATE",
      "JOIN",
      "EXCEPT",
      "UNION"
    ],
    "correct": [
      3
    ],
    "type": "single",
    "refs": [
      {
        "source": "a",
        "number": 84,
        "page": "36–37"
      },
      {
        "source": "aa",
        "number": 84,
        "page": "36–37"
      },
      {
        "source": "i",
        "number": 30,
        "page": 26
      }
    ]
  },
  {
    "id": "a85",
    "topic": "sql",
    "explanation": "DROP TABLE removes the table definition along with its data and associated objects. TRUNCATE TABLE clears rows while leaving the definition.",
    "underline": "CREATE TABLE",
    "stem": "This question requires that you evaluate the underlined text to determine if it is correct.\nThe CREATE TABLE command removes one or more table definitions and all data, indexes, triggers, constraints, and permission specifications for those tables.\nInstructions: Review the underlined text. If it makes the statement correct, select \"No change is needed.\" If the statement is incorrect, select the answer choice that makes the statement correct",
    "choices": [
      "No change is needed",
      "DROP TABLE",
      "TRUNCATE TABLE",
      "ALTER TABLE"
    ],
    "correct": [
      1
    ],
    "type": "single",
    "refs": [
      {
        "source": "a",
        "number": 85,
        "page": 37
      },
      {
        "source": "aa",
        "number": 85,
        "page": 37
      }
    ]
  },
  {
    "id": "a86",
    "topic": "keys",
    "explanation": "A primary key uniquely identifies each row, including when the key uses multiple columns. A foreign key checks a reference. The study guide resolves the printed-key conflict.",
    "stem": "You accept an IT internship at a local charity. The charity wants you to help them with compliance and auditing requirements.\nYou need to ensure that a column or combination of columns uniquely identifies each row of a table.\nWhich constraint should you define?",
    "choices": [
      "Primary key",
      "Secondary key",
      "Foreign key",
      "Default key"
    ],
    "correct": [
      0
    ],
    "type": "single",
    "refs": [
      {
        "source": "a",
        "number": 86,
        "page": 37
      },
      {
        "source": "aa",
        "number": 86,
        "page": 37
      }
    ]
  },
  {
    "id": "a87",
    "type": "match",
    "topic": "objects",
    "stem": "The following illustration shows the structure of a clustered index in a single partition:",
    "rows": [
      "A clustered index improves the performance of queries that [answer choice].",
      "A clustered index improves the performance of queries on columns that [answer choice]."
    ],
    "choices": [
      "return large result sets",
      "return a range of values by using the = operator",
      "do not use ORDER BY or GROUP BY clauses",
      "are accessed randomly",
      "are accessed sequentially",
      "are not unique or contain many common values"
    ],
    "correct": [
      0,
      4
    ],
    "explanation": "The leaf level contains the data rows in index-key order. Nearby keys can be read in sequence, which helps when accessing a large run of rows.",
    "rowOptions": [
      [
        0,
        1,
        2
      ],
      [
        3,
        4,
        5
      ]
    ],
    "figure": {
      "src": "figures/clustered-index.png",
      "alt": "A clustered index tree with root, intermediate index rows and leaf data rows. The nodes at each level have previous and next links."
    },
    "refs": [
      {
        "source": "a",
        "number": 87,
        "page": "37–39"
      },
      {
        "source": "aa",
        "number": 87,
        "page": "37–39"
      },
      {
        "source": "i",
        "number": 26,
        "page": 6
      }
    ]
  },
  {
    "id": "a88",
    "type": "match",
    "topic": "objects",
    "stem": "You have the following table:",
    "rows": [
      "Adding a [answer choice] on the FlightNumber column physically sorts rows in the table by FlightNumber.",
      "Adding a [answer choice] on the Airline column retrieves data faster, but will not physically sort rows in the table by Airline."
    ],
    "choices": [
      "foreign key",
      "clustered index",
      "nonclustered index"
    ],
    "correct": [
      1,
      2
    ],
    "explanation": "The clustered index determines the order of the data at the leaf level. A nonclustered index supplies another way to find matching rows without changing the clustering key.",
    "context": [
      {
        "headers": [
          "FlightNumber",
          "Airline"
        ],
        "rows": [
          [
            "1",
            "Blue Yonder Airlines"
          ],
          [
            "2",
            "Margie’s Travel"
          ],
          [
            "3",
            "Northwind Traders"
          ]
        ]
      }
    ],
    "refs": [
      {
        "source": "a",
        "number": 88,
        "page": "39–40"
      },
      {
        "source": "aa",
        "number": 88,
        "page": "39–40"
      }
    ]
  },
  {
    "id": "a89",
    "topic": "keys",
    "explanation": "A foreign key links rows to an existing related key. An index aids access and does not establish referential integrity. The study guide resolves the printed-key conflict.",
    "stem": "While attending college, you accept an IT internship at a local charity. The charity needs to report on data that is related and exists in two tables.\nYou need to establish a relationship between the data that is in the two tables.\nWhich constraint should you define?",
    "choices": [
      "Foreign key",
      "Index key",
      "Link key",
      "Default key"
    ],
    "correct": [
      0
    ],
    "type": "single",
    "refs": [
      {
        "source": "a",
        "number": 89,
        "page": 40
      },
      {
        "source": "aa",
        "number": 89,
        "page": 40
      }
    ]
  },
  {
    "id": "a90",
    "topic": "objects",
    "explanation": "A view can expose selected data through its defining SELECT. Use a foreign key to enforce referential integrity.",
    "underline": "ensure referential integrity",
    "stem": "This question requires that you evaluate the underlined text to determine if it is correct.\nA view can be used to ensure referential integrity.\nInstructions: Review the underlined text. If it makes the statement correct, select \"No change is needed.\" If the statement is incorrect, select the answer choice that makes the statement correct",
    "choices": [
      "No change is needed.",
      "Save an extra copy of data stored in a separate table.",
      "Limit access to specific rows or columns of data in a table.",
      "Save historical data before deleting it from the base table."
    ],
    "correct": [
      2
    ],
    "type": "single",
    "refs": [
      {
        "source": "a",
        "number": 90,
        "page": 40
      },
      {
        "source": "aa",
        "number": 90,
        "page": 40
      }
    ]
  },
  {
    "id": "a91",
    "type": "match",
    "topic": "objects",
    "stem": "You need to set up a database to provide a view of North American mammals. Match the Structured Query Language (SQL) statements to the SQL query.",
    "rows": [
      "Code segment 1",
      "Code segment 2",
      "Code segment 3"
    ],
    "choices": [
      "CREATE VIEW [dbo].[NorthAmericanMammals_View]",
      "GENERATE VIEW [dbo].[NorthAmericanMammals_View]",
      "AS JOIN a.Id, a.Name",
      "AS SELECT a.Id, a.Name",
      "FROM Animal a",
      "JOIN Animal a"
    ],
    "correct": [
      0,
      3,
      4
    ],
    "explanation": "CREATE VIEW names the view, AS SELECT defines its output columns, and FROM Animal a supplies the rows. WHERE then limits the view to North American mammals.",
    "context": [
      {
        "code": "[1]\n[2]\n[3]\nWHERE a.Class = 'Mammals'\nAND a.InNorthAmerica = 1"
      }
    ],
    "refs": [
      {
        "source": "a",
        "number": 91,
        "page": 41
      },
      {
        "source": "aa",
        "number": 91,
        "page": 41
      },
      {
        "source": "i",
        "number": 31,
        "page": 27
      }
    ]
  },
  {
    "id": "a96",
    "topic": "keys",
    "explanation": "A foreign key on Sales can require a matching salesperson row in Salesperson. The study guide resolves the printed-key conflict.",
    "stem": "You have two tables named Salesperson and Sales.\nYou need to ensure that each record in the Sales table has a valid associated salesperson record in the\nSalesperson table.\nWhich database object should you add to the Sales table?",
    "choices": [
      "Nonclustered index",
      "Primary key",
      "Foreign key",
      "Clustered index"
    ],
    "correct": [
      2
    ],
    "type": "single",
    "refs": [
      {
        "source": "a",
        "number": 96,
        "page": 45
      },
      {
        "source": "aa",
        "number": 96,
        "page": 45
      }
    ]
  },
  {
    "id": "a97",
    "type": "match",
    "topic": "sql",
    "stem": "Your class project requires that you help a charity set up a website. Each volunteer record must be uniquely identified. The information stored includes given name, surname, date of birth, phone number, and photo.\nMatch the SQL statements to the table definition.",
    "rows": [
      "Id",
      "DateOfBirth",
      "Photo"
    ],
    "choices": [
      "TIMESTAMP NULL,",
      "DATE NULL,",
      "IMAGE NULL,",
      "XML NULL,",
      "INT NOT NULL PRIMARY KEY,",
      "INT NOT NULL FOREIGN KEY,"
    ],
    "correct": [
      4,
      1,
      2
    ],
    "explanation": "An integer PRIMARY KEY uniquely identifies volunteers. DATE stores a date of birth, and IMAGE is the legacy SQL Server binary type offered for a photo.",
    "context": [
      {
        "code": "CREATE TABLE [dbo].[Volunteer]\n(\n  [Id] [1]\n  [GivenName] NCHAR(255) NULL,\n  [Surname] NCHAR(255) NULL,\n  [DateOfBirth] [2]\n  [PhoneNumber] NCHAR(10) NULL,\n  [Photo] [3]\n)"
      }
    ],
    "refs": [
      {
        "source": "a",
        "number": 97,
        "page": "45–46"
      },
      {
        "source": "aa",
        "number": 97,
        "page": "45–46"
      }
    ]
  },
  {
    "id": "a98",
    "topic": "sql",
    "explanation": "CREATE TABLE adds a table. ALTER TABLE changes the definition of a table that already exists.",
    "underline": "ALTER",
    "stem": "This question requires that you evaluate the underlined text to determine if it is correct.\nUse the ALTER statement to add a new table in a database.\nInstructions: Review the underlined text. If it makes the statement correct, select \"No change is needed.\" If the statement is incorrect, select the answer choice that makes the statement correct.",
    "choices": [
      "No change is needed",
      "UPDATE",
      "INSERT",
      "CREATE"
    ],
    "correct": [
      3
    ],
    "type": "single",
    "refs": [
      {
        "source": "a",
        "number": 98,
        "page": 46
      },
      {
        "source": "aa",
        "number": 98,
        "page": 46
      }
    ]
  },
  {
    "id": "a99",
    "topic": "sql",
    "explanation": "Of these DDL verbs, ALTER represents a change to an existing structure. The exact syntax for renaming a column depends on the database system.",
    "stem": "You need to rename a column in a database table.\nWhich data definition language (DDL) statement should you use?",
    "choices": [
      "ALTER",
      "INSERT",
      "CREATE",
      "UPDATE"
    ],
    "correct": [
      0
    ],
    "type": "single",
    "refs": [
      {
        "source": "a",
        "number": 99,
        "page": 47
      },
      {
        "source": "aa",
        "number": 99,
        "page": 47
      }
    ]
  },
  {
    "id": "a100",
    "type": "match",
    "topic": "joins",
    "stem": "You have two database tables as defined below. The first table contains information about students. The second table contains information about courses. The two tables are related by CourseID.\nMatch the CourseName to the StudentName.",
    "rows": [
      "Brad",
      "Joe",
      "Susan"
    ],
    "choices": [
      "Geography",
      "History",
      "Math",
      "Reading",
      "Science"
    ],
    "correct": [
      3,
      2,
      4
    ],
    "explanation": "Match the CourseID in each student row to the same ID in the course table. Brad’s 4 is Reading, Joe’s 1 is Math, and Susan’s 2 is Science.",
    "context": [
      {
        "headers": [
          "StudentID",
          "StudentName",
          "CourseID"
        ],
        "rows": [
          [
            "1",
            "Brad",
            "4"
          ],
          [
            "2",
            "Joe",
            "1"
          ],
          [
            "3",
            "Susan",
            "2"
          ]
        ]
      },
      {
        "headers": [
          "CourseID",
          "CourseName"
        ],
        "rows": [
          [
            "1",
            "Math"
          ],
          [
            "2",
            "Science"
          ],
          [
            "3",
            "Geography"
          ],
          [
            "4",
            "Reading"
          ],
          [
            "5",
            "History"
          ]
        ]
      }
    ],
    "refs": [
      {
        "source": "a",
        "number": 100,
        "page": "47–48"
      },
      {
        "source": "aa",
        "number": 100,
        "page": "47–48"
      }
    ]
  },
  {
    "id": "a101",
    "topic": "sql",
    "explanation": "DDL statements such as CREATE, DROP, and ALTER define or change database objects. An index mainly supports lookup.",
    "underline": "indexing",
    "stem": "This question requires that you evaluate the underlined text to determine if it is correct.\nUse indexing to create, remove, or change database objects.\nInstructions: Review the underlined text. If it makes the statement correct, select \"No change is needed.\" If the statement is incorrect, select the answer choice that makes the statement correct.",
    "choices": [
      "No change is needed.",
      "Data manipulation language (DML) statements",
      "Data definition language (DDL) statements",
      "A unique constraint"
    ],
    "correct": [
      2
    ],
    "type": "single",
    "refs": [
      {
        "source": "a",
        "number": 101,
        "page": 48
      },
      {
        "source": "aa",
        "number": 101,
        "page": 48
      }
    ]
  },
  {
    "id": "a102",
    "topic": "sql",
    "explanation": "INSERT adds new rows. CREATE defines structures and JOIN combines related rows. The study guide resolves the printed-key conflict.",
    "stem": "You need to add rows to a database table.\nWhich Structured Query Language (SQL) keyword should you use?",
    "choices": [
      "JOIN",
      "INSERT",
      "CREATE",
      "UPDATE"
    ],
    "correct": [
      1
    ],
    "type": "single",
    "refs": [
      {
        "source": "a",
        "number": 102,
        "page": 49
      },
      {
        "source": "aa",
        "number": 102,
        "page": 49
      }
    ]
  },
  {
    "id": "a103",
    "topic": "joins",
    "explanation": "JOIN relates rows across two tables using the common column as the matching condition. UNION appends compatible query results. The study guide resolves the printed-key conflict.",
    "stem": "You need to retrieve data from two related database tables based on a column that exists in both tables.\nWhich command should you use in a query?",
    "choices": [
      "INTERSECT",
      "UNION",
      "JOIN",
      "TRUNCATE"
    ],
    "correct": [
      2
    ],
    "type": "single",
    "refs": [
      {
        "source": "a",
        "number": 103,
        "page": 49
      },
      {
        "source": "aa",
        "number": 103,
        "page": 49
      }
    ]
  },
  {
    "id": "a104",
    "topic": "sql",
    "explanation": "Both INSERT statements give the values in column order. One names the columns explicitly. The other relies on the displayed table order. UPDATE modifies existing rows.",
    "stem": "You have a database table that contains the following columns. You must insert the following record into the table.\nWhich two Structured Query Language (SQL) statements can you use? (Choose two.)",
    "choices": [
      "INSERT INTO AddressInfo ('1234 Main Street', 'Dallas', 'TX', '75201')\nVALUES ([StreetAddress], [City], [State], [PostalCode])",
      "INSERT INTO AddressInfo ([StreetAddress], [City], [State], [PostalCode])\nVALUES ('1234 main Street', 'Dallas', 'TX', '75201')",
      "INSERT INTO AddressInfo VALUES ('1234 Main Street', 'Dallas', 'TX', '75201')",
      "UPDATE AddressInfo SET [StreetAddress]='1234 Main Street', [City]='Dallas',\n[State]='TX', [PostalCode]='75201'"
    ],
    "correct": [
      1,
      2
    ],
    "type": "multiple",
    "context": [
      {
        "headers": [
          "Column",
          "Data type",
          "Allows NULL"
        ],
        "rows": [
          [
            "StreetAddress",
            "varchar(255)",
            "Yes"
          ],
          [
            "City",
            "varchar(255)",
            "Yes"
          ],
          [
            "State",
            "varchar(2)",
            "Yes"
          ],
          [
            "PostalCode",
            "varchar(15)",
            "Yes"
          ]
        ]
      },
      {
        "headers": [
          "StreetAddress",
          "City",
          "State",
          "PostalCode"
        ],
        "rows": [
          [
            "1234 Main Street",
            "Dallas",
            "TX",
            "75201"
          ]
        ]
      }
    ],
    "codeChoices": true,
    "refs": [
      {
        "source": "a",
        "number": 104,
        "page": "49–50"
      },
      {
        "source": "aa",
        "number": 104,
        "page": "49–50"
      },
      {
        "source": "i",
        "number": 36,
        "page": 16
      }
    ]
  },
  {
    "id": "a105",
    "topic": "joins",
    "explanation": "INTERSECT produces rows present in both query results. UNION returns rows from either result.",
    "underline": "JOIN",
    "stem": "This question requires that you evaluate the underlined text to determine if it is correct.\nThe JOIN keyword combines the results of two queries and returns only rows that appear in both result sets.\nInstructions: Review the underlined text. If it makes the statement correct, select \"No change is needed.\" If the statement is incorrect, select the answer choice that makes the statement correct",
    "choices": [
      "No change is needed",
      "INTERSECT",
      "ALL",
      "UNION"
    ],
    "correct": [
      1
    ],
    "type": "single",
    "refs": [
      {
        "source": "a",
        "number": 105,
        "page": 50
      },
      {
        "source": "aa",
        "number": 105,
        "page": 50
      },
      {
        "source": "a",
        "number": 140,
        "page": 71
      },
      {
        "source": "aa",
        "number": 140,
        "page": 71
      },
      {
        "source": "i",
        "number": 15,
        "page": 25
      }
    ]
  },
  {
    "id": "a107",
    "topic": "keys",
    "explanation": "In this reviewer’s version, ChapterId and LanguageId each uniquely identify a row in their respective table. The pair identifies a chapter-language link. The printed key incorrectly chooses City instead of LanguageId.",
    "stem": "You accept an IT internship at a local charity. The charity has two tables in their data model named Chapter and Language, as defined below:\nYou create a third table named ChapterLanguage to relate the Chapter table and the Language table.\nYou need to select columns from the Chapter and Language tables to create a composite primary key for the\nChapterLanguage table.\nWhich two columns should you select? (Choose two.)",
    "choices": [
      "ChapterId",
      "LanguageId",
      "Country",
      "Region",
      "City",
      "LanguageName"
    ],
    "correct": [
      0,
      1
    ],
    "type": "multiple",
    "context": [
      {
        "headers": [
          "ChapterId",
          "City",
          "Region",
          "Country"
        ],
        "rows": [
          [
            "1",
            "Chicago",
            "Illinois",
            "USA"
          ],
          [
            "2",
            "Los Angeles",
            "California",
            "USA"
          ],
          [
            "3",
            "New York City",
            "New York",
            "USA"
          ],
          [
            "4",
            "Toronto",
            "Ontario",
            "Canada"
          ]
        ]
      },
      {
        "headers": [
          "LanguageId",
          "LanguageName"
        ],
        "rows": [
          [
            "1",
            "English"
          ],
          [
            "2",
            "Spanish"
          ],
          [
            "3",
            "French"
          ],
          [
            "4",
            "German"
          ]
        ]
      }
    ],
    "refs": [
      {
        "source": "a",
        "number": 107,
        "page": "51–52"
      },
      {
        "source": "aa",
        "number": 107,
        "page": "51–52"
      }
    ]
  },
  {
    "id": "a112",
    "topic": "data",
    "explanation": "Create one table with a column for each attribute. Each volunteer then occupies one row.",
    "stem": "Your class project requires that you help a charity to create a website that registers volunteers.\nThe website must store the following data about the volunteers:\nGiven name\nSurname\nTelephone number\nEmail address You need to recommend a correct way to store the data.\nWhat do you recommend?",
    "choices": [
      "Create a table that contains columns that are named given name, surname, phone number, and email.",
      "Create a table that contains rows that are named given name, surname, phone number, and email.",
      "Create a view that contains columns that are named given name surname, phone number, and email.",
      "Create a view that contains rows that are named given name surname, phone number, and email"
    ],
    "correct": [
      0
    ],
    "type": "single",
    "refs": [
      {
        "source": "a",
        "number": 112,
        "page": 54
      },
      {
        "source": "aa",
        "number": 112,
        "page": 54
      }
    ]
  },
  {
    "id": "a115",
    "type": "match",
    "topic": "security",
    "stem": "You have a user that has server roles as defined below:",
    "rows": [
      "The user can perform [answer choice] actions on data that is on the server.",
      "The user can perform [answer choice] actions on database objects that are on the server."
    ],
    "choices": [
      "no",
      "read-only",
      "unlimited",
      "configuration"
    ],
    "correct": [
      2,
      2
    ],
    "explanation": "The selected sysadmin server role can perform any activity in the SQL Server instance. The role includes access to both the data and the database objects.",
    "rowOptions": [
      [
        0,
        1,
        2
      ],
      [
        0,
        2,
        3
      ]
    ],
    "context": [
      {
        "lines": [
          "Selected server roles: public, sysadmin"
        ]
      }
    ],
    "refs": [
      {
        "source": "a",
        "number": 115,
        "page": "55–56"
      },
      {
        "source": "aa",
        "number": 115,
        "page": "55–56"
      }
    ]
  },
  {
    "id": "a117",
    "type": "truefalse",
    "topic": "objects",
    "stem": "For each statement, select True or False.",
    "rows": [
      "You can delete data by using a stored procedure.",
      "A function must have a return value.",
      "A stored procedure must have a return value."
    ],
    "choices": [
      "True",
      "False"
    ],
    "correct": [
      0,
      0,
      1
    ],
    "explanation": "A procedure can run a DELETE statement. A function must return a value, which can be scalar or a table. A procedure can run without defining a returned value.",
    "fixed": true,
    "truth": true,
    "refs": [
      {
        "source": "a",
        "number": 117,
        "page": "58–59"
      },
      {
        "source": "aa",
        "number": 117,
        "page": "58–59"
      },
      {
        "source": "i",
        "number": 25,
        "page": 5
      }
    ]
  },
  {
    "id": "a120",
    "topic": "security",
    "explanation": "BEGIN TRANSACTION starts the unit of work, DELETE removes the specified volunteer row, and COMMIT completes the transaction.",
    "stem": "You accept an IT internship at a local charity. The charity asks you to keep a record of its volunteers by using a database table named Volunteer.\nWhen volunteers ask to be removed from mailing lists, the table must be updated.\nYou need to use a transaction to ensure that the database has data integrity and referential integrity.\nWhich statement should you use?",
    "choices": [
      "BEGIN TRANSACTION VolunteerDelete;\nDELETE FROM Volunteer WHERE Id = 13;\nCOMMIT TRANSACTION VolunteerDelete;",
      "WHILE TRANSACTION VolunteerDelete;\nDELETE FROM Volunteer WHERE Id = 13;\nCATCH TRANSACTION VolunteerDelete;",
      "OPEN TRANSACTION VolunteerDelete;\nDELETE FROM Volunteer WHERE Id = 13;\nCLOSE TRANSACTION VolunteerDelete;",
      "UPDATE TRANSACTION VolunteerDelete;\nDELETE FROM Volunteer WHERE Id = 13;\nEND TRANSACTION VolunteerDelete;"
    ],
    "correct": [
      0
    ],
    "type": "single",
    "codeChoices": true,
    "refs": [
      {
        "source": "a",
        "number": 120,
        "page": "60–61"
      },
      {
        "source": "aa",
        "number": 120,
        "page": "60–61"
      }
    ]
  },
  {
    "id": "a121",
    "topic": "sql",
    "explanation": "TRUNCATE TABLE removes every row without logging individual row deletions. ALTER TABLE changes the table's structure.",
    "underline": "ALTER TABLE",
    "stem": "This question requires that you evaluate the underlined text to determine if it is correct.\nALTER TABLE removes all rows from a table without logging the individual row deletions.\nInstructions: Review the underlined text. If it makes the statement correct, select \"No change is needed.\" If the statement is incorrect, select the answer choice that makes the statement correct.",
    "choices": [
      "No change is needed",
      "DROP TABLE",
      "TRUNCATE TABLE",
      "CREATE TABLE"
    ],
    "correct": [
      2
    ],
    "type": "single",
    "refs": [
      {
        "source": "a",
        "number": 121,
        "page": 61
      },
      {
        "source": "aa",
        "number": 121,
        "page": 61
      }
    ]
  },
  {
    "id": "a122",
    "topic": "data",
    "explanation": "Money is the listed numeric type suited to amounts used in financial calculations. Bit stores a binary flag and Varchar stores text.",
    "stem": "You work at a coffee shop. They ask you to set up a website that stores charges on purchases.\nYou need to recommend a data type in a database table to run financial functions against the charged amounts.\nWhich data type should you recommend?",
    "choices": [
      "Money",
      "Bit",
      "Varchar",
      "Binary"
    ],
    "correct": [
      0
    ],
    "type": "single",
    "refs": [
      {
        "source": "a",
        "number": 122,
        "page": "61–62"
      },
      {
        "source": "aa",
        "number": 122,
        "page": "61–62"
      }
    ]
  },
  {
    "id": "a126",
    "topic": "sql",
    "explanation": "CREATE TABLE must be followed by the table name and a parenthesized column list. ID and Age are integers, and Name uses a variable-length character type.",
    "stem": "You are creating a database object named Student to store the following data:\nWhich syntax should you use to create the object?",
    "choices": [
      "CREATE TABLE Student (\nID INT,\nName VARCHAR(100),\nAge INT )",
      "CREATE (\nTABLE Student\nID INT,\nName VARCHAR(100),\nAge INT )",
      "CREATE Student (\nID INT,\nName VARCHAR(100),\nAge INT )",
      "CREATE TABLE (\nName VARCHAR(100),\nAge INT )"
    ],
    "correct": [
      0
    ],
    "type": "single",
    "context": [
      {
        "headers": [
          "ID",
          "Name",
          "Age"
        ],
        "rows": [
          [
            "1",
            "Rene",
            "18"
          ],
          [
            "2",
            "Tia",
            "22"
          ],
          [
            "3",
            "Oliver",
            "25"
          ]
        ]
      }
    ],
    "codeChoices": true,
    "refs": [
      {
        "source": "a",
        "number": 126,
        "page": "63–64"
      },
      {
        "source": "aa",
        "number": 126,
        "page": "63–64"
      },
      {
        "source": "i",
        "number": null,
        "page": 17
      }
    ]
  },
  {
    "id": "a127",
    "topic": "data",
    "explanation": "A table stores records for later processing. A view presents data, and a procedure or function executes logic. The printed answer conflicts with the question and the study guide's table definition.",
    "stem": "You develop a database to store data about textbooks. The data must be stored to process at a later time.\nWhich database object should you use to store the data?",
    "choices": [
      "View",
      "Table",
      "Function",
      "Stored procedure"
    ],
    "correct": [
      1
    ],
    "type": "single",
    "refs": [
      {
        "source": "a",
        "number": 127,
        "page": 64
      },
      {
        "source": "aa",
        "number": 127,
        "page": 64
      }
    ]
  },
  {
    "id": "a129",
    "type": "match",
    "topic": "keys",
    "stem": "You have two database tables as defined below. The StateID column is unique in the State table. The AddressID column is unique in the Address table. The two tables are related by the StateID column.",
    "rows": [
      "StateID is a/an [answer choice] in the State table.",
      "StateID is a/an [answer choice] in the Address table."
    ],
    "choices": [
      "index",
      "union",
      "foreign key",
      "primary key"
    ],
    "correct": [
      3,
      2
    ],
    "explanation": "The diagram marks State.StateID as the primary key. Address.StateID references it so every stored state reference points to a State row.",
    "context": [
      {
        "lines": [
          "State: StateID (key), Name, Abbreviation",
          "Address: AddressID (key), StreetAddress, City, StateID, PostalCode",
          "State.StateID → Address.StateID"
        ]
      }
    ],
    "refs": [
      {
        "source": "a",
        "number": 129,
        "page": "65–66"
      },
      {
        "source": "aa",
        "number": 129,
        "page": "65–66"
      }
    ]
  },
  {
    "id": "a130",
    "topic": "objects",
    "explanation": "An index on Salary can support the range filter in WHERE. Constraints govern which values are allowed and do not supply this lookup structure. The printed answer conflicts with the indexing guidance.",
    "stem": "You have the following SQL query\nSELECT * FROM dbo.ProAthlete WHERE Salary > 500000 The query takes too much time to return data.\nYou need to improve the performance of the query.\nWhich item should you add to the Salary column?",
    "choices": [
      "Non-null constraint",
      "Default constraint",
      "Index",
      "Foreign key"
    ],
    "correct": [
      2
    ],
    "type": "single",
    "refs": [
      {
        "source": "a",
        "number": 130,
        "page": 66
      },
      {
        "source": "aa",
        "number": 130,
        "page": 66
      }
    ]
  },
  {
    "id": "a131",
    "topic": "keys",
    "explanation": "ModelEngine references both Model and Engine, and Model references Make. With referential integrity and no cascade, remove the dependent ModelEngine row before deleting its parent rows. The printed key would start at the wrong end of the dependencies.",
    "stem": "You work for a small auto trading company. You need to remove a car from the company database.\nInformation about the car is stored in the following tables.\nAll of the car’s parts are custom made, so they each have a row in every table. Cascading deletes are not enabled but referential integrity is.\nFrom which table must you first make your deletion?",
    "choices": [
      "Make",
      "Model",
      "Engine",
      "ModelEngine"
    ],
    "correct": [
      3
    ],
    "type": "single",
    "context": [
      {
        "lines": [
          "Make (ID, Manufacturer, Headquarters) → Model (ID, MakeID, ModelName, Description)",
          "Model → ModelEngine (ID, ModelID, EngineID) ← Engine (ID, Cylinders, HP)"
        ]
      }
    ],
    "refs": [
      {
        "source": "a",
        "number": 131,
        "page": "66–67"
      },
      {
        "source": "aa",
        "number": 131,
        "page": "66–67"
      }
    ]
  },
  {
    "id": "a133",
    "topic": "queries",
    "explanation": "Use AND so both the name and city must match. OR would also select the other Harry and other borrowers in San Francisco.",
    "stem": "You create the following table, which lists how many books you have on loan to your friends.\nHarry in San Francisco returns your books.\nWhich statement will update your table correctly?",
    "choices": [
      "UPDATE LoanedBooks\nSET Books = 0\nWHERE (Name = 'Harry' AND City = 'San Francisco')",
      "UPDATE LoanedBooks\nSET Books = 0\nWHERE (Name = 'Harry' OR City = 'San Francisco')",
      "UPDATE LoanedBooks\nSET Books = 0\nWHERE (Name in 'Harry', 'San Francisco')",
      "INSERT INTO LoanedBooks\nSET Books = 0\nWHERE ID = 4"
    ],
    "correct": [
      0
    ],
    "type": "single",
    "context": [
      {
        "headers": [
          "ID",
          "Name",
          "City",
          "Books"
        ],
        "rows": [
          [
            "1",
            "Harry",
            "New York",
            "2"
          ],
          [
            "2",
            "Sally",
            "San Francisco",
            "3"
          ],
          [
            "3",
            "Sue",
            "Chicago",
            "0"
          ],
          [
            "4",
            "Harry",
            "San Francisco",
            "3"
          ],
          [
            "5",
            "William",
            "Detroit",
            "1"
          ]
        ]
      }
    ],
    "codeChoices": true,
    "refs": [
      {
        "source": "a",
        "number": 133,
        "page": "67–68"
      },
      {
        "source": "aa",
        "number": 133,
        "page": "67–68"
      },
      {
        "source": "i",
        "number": 21,
        "page": 1
      }
    ]
  },
  {
    "id": "a134",
    "topic": "sql",
    "explanation": "SELECT retrieves data and INSERT adds data, both in the guide’s DML group. ALTER TABLE changes a table definition.",
    "stem": "You are developing a SQL query.\nWhich two SQL constructs represent data manipulation language (DML) statements? Choose two.",
    "choices": [
      "SELECT EmployeeName FROM Employee\nWHERE EmployeeName = 'Jack Smith';",
      "INSERT INTO Employee\nVALUES ('Jack Smith')",
      "ALTER TABLE Employee\nADD EmployeeName Varchar;",
      "CREATE ROW IN Employee\nWHERE EmployeeName = 'Jack Smith';"
    ],
    "correct": [
      0,
      1
    ],
    "type": "multiple",
    "codeChoices": true,
    "refs": [
      {
        "source": "a",
        "number": 134,
        "page": "68–69"
      },
      {
        "source": "aa",
        "number": 134,
        "page": "68–69"
      }
    ]
  },
  {
    "id": "a135",
    "topic": "objects",
    "explanation": "A WHERE clause in the defining SELECT filters the rows a view exposes.",
    "stem": "You need to create a view to filter rows of data from an underling table.\nWhich type of clause must be included in the CREATE VIEW statement?",
    "choices": [
      "CONSTRAINT",
      "WHERE",
      "JOIN",
      "FILTER"
    ],
    "correct": [
      1
    ],
    "type": "single",
    "refs": [
      {
        "source": "a",
        "number": 135,
        "page": 69
      },
      {
        "source": "aa",
        "number": 135,
        "page": 69
      }
    ]
  },
  {
    "id": "a137",
    "topic": "keys",
    "explanation": "A constraint limits allowed data. A primary key is one particular constraint, and an index mainly supports lookup. The ITS version names a primary key. A primary key is one specific constraint. The matching text reviewer and guide identify the general feature as a constraint.",
    "underline": "attribute",
    "stem": "This question requires that you evaluate the underlined text to determine if it is correct.\nA relational database management system employs the concept of an attribute to ensure that data entered into a field in a column is valid.\nInstructions: Review the underlined text. If it makes the statement correct, select \"No change is needed.\" If the statement is incorrect, select the answer choice that makes the statement correct.",
    "choices": [
      "No change is needed",
      "a primary key",
      "a constraint",
      "an index"
    ],
    "correct": [
      2
    ],
    "type": "single",
    "refs": [
      {
        "source": "a",
        "number": 137,
        "page": 70
      },
      {
        "source": "aa",
        "number": 137,
        "page": 70
      },
      {
        "source": "i",
        "number": 31,
        "page": 11
      }
    ]
  },
  {
    "id": "b1",
    "topic": "design",
    "explanation": "Second normal form requires first normal form and full dependence of non-key attributes on the candidate key. The clue is dependence on the entire key. Third normal form also addresses transitive dependencies.",
    "stem": "John works as a Database Administrator for Bluewell Inc. The company has a SQL Server database. A table in the database has a candidate key and an attribute that is not a constituent of the candidate key. The non-key attribute depends upon the whole of the candidate key rather than just a part of it. Which of the following normal forms is represented in the scenario?",
    "choices": [
      "4 NF",
      "2 NF",
      "1 NF",
      "3 NF"
    ],
    "correct": [
      1
    ],
    "type": "single",
    "refs": [
      {
        "source": "b",
        "number": 1,
        "page": 2
      }
    ]
  },
  {
    "id": "b2",
    "topic": "design",
    "explanation": "Logical design uses a chosen data model while staying independent of a particular database system. Physical design deals with implementation on a specific system.",
    "stem": "You work as a Database Designer for DataOneWorld Inc. The company has a SQL Server database. You are assigned the task of creating a data model of an enterprise based on a specific data model. The model to be created should be independent of a particular DBMS. Which of the following database designs will help you accomplish the task?",
    "choices": [
      "Logical database design",
      "Conceptual database design",
      "Physical database design",
      "Application design"
    ],
    "correct": [
      0
    ],
    "type": "single",
    "refs": [
      {
        "source": "b",
        "number": 2,
        "page": 3
      }
    ]
  },
  {
    "id": "b3",
    "topic": "design",
    "explanation": "Gathering information establishes requirements, including what people need from the database through interviews.",
    "stem": "Which of the following steps in database planning helps to determine the requirements of the database through interviewing?",
    "choices": [
      "Gathering information",
      "Identifying the relationship between objects",
      "Identify the objects",
      "Identifying the type of information for each objects",
      "Modeling the object"
    ],
    "correct": [
      0
    ],
    "type": "single",
    "refs": [
      {
        "source": "b",
        "number": 3,
        "page": "3–4"
      }
    ]
  },
  {
    "id": "b5",
    "topic": "security",
    "explanation": "A lock restricts conflicting access while another operation uses the item. A deadlock is a situation where operations wait for one another.",
    "stem": "Which of the following database terms is described in the statement below? \"It prevents the current database operation from reading or writing a data item while the data item is being accessed by another operation.\"",
    "choices": [
      "Lock",
      "Encryption",
      "Constraint",
      "Deadlock"
    ],
    "correct": [
      0
    ],
    "type": "single",
    "refs": [
      {
        "source": "b",
        "number": 5,
        "page": 5
      }
    ]
  },
  {
    "id": "b7",
    "topic": "sql",
    "explanation": "The reviewer describes Data Pump imports and SQL*Loader loads, both of which can populate tables in Oracle. INSERT adds rows directly. MERGE can insert where its matching condition finds no target row.",
    "stem": "Which of the following can be used to populate a table? Each correct answer represents a complete solution.\nChoose all that apply.",
    "choices": [
      "Data Pump",
      "SQL*Loader",
      "INSERT statement",
      "MERGE statement"
    ],
    "correct": [
      0,
      1,
      2,
      3
    ],
    "type": "multiple",
    "refs": [
      {
        "source": "b",
        "number": 7,
        "page": "7–8"
      }
    ]
  },
  {
    "id": "b9",
    "topic": "design",
    "explanation": "Application design covers the user interface and the programs that use the database. The database design covers the organization of the data.",
    "stem": "Which of the following is a design of the user interface and the application programs that use and process the database?",
    "choices": [
      "Application Design",
      "Object Modeling",
      "Database Design",
      "Database Planning"
    ],
    "correct": [
      0
    ],
    "type": "single",
    "refs": [
      {
        "source": "b",
        "number": 9,
        "page": 10
      }
    ]
  },
  {
    "id": "b11",
    "topic": "design",
    "explanation": "Database design models the data and relationships needed to support the enterprise's operations. Planning organizes the work, and application design covers the software that uses the data.",
    "stem": "You work as a Database Administrator for InfoTech Inc. The company has a database and they want you to create a design for a database that will support the enterprise's operations and objectives. Which of the following will you use to accomplish the task?",
    "choices": [
      "Application design",
      "Database design",
      "Database planning",
      "Requirements collection and analysis"
    ],
    "correct": [
      1
    ],
    "type": "single",
    "refs": [
      {
        "source": "b",
        "number": 11,
        "page": 11
      },
      {
        "source": "b",
        "number": 38,
        "page": 32
      }
    ]
  },
  {
    "id": "b12",
    "topic": "keys",
    "explanation": "A good key is unique, non-null, and stable. A separate employee ID also avoids using sensitive login or password data as identifying keys. The reviewer cites all four considerations.",
    "stem": "You work as a Database Designer for Tritech Inc. You are designing a table named Info. The table contains the following attributes:\nLogin and Password\nName\nContactNumber\nAddress\nEach new employee joining the company is assigned an E-mail Login and Password. This E-mail Login and\nPassword is used by each employee to access his account on the company's Web site. The value of both the attributes should be unique and cannot be NULL. You design an artificial key EmpID in the Info table to serve as a primary key. Which of the following factors lead you to define an artificial key for use as a primary key in the Info table?\nEach correct answer represents a part of the solution. Choose all that apply.",
    "choices": [
      "The value of the primary key cannot be NULL.",
      "The value of the primary key must be persistent.",
      "The natural key contains highly sensitive data.",
      "The value of the primary key must be unique."
    ],
    "correct": [
      0,
      1,
      2,
      3
    ],
    "type": "multiple",
    "refs": [
      {
        "source": "b",
        "number": 12,
        "page": "11–12"
      }
    ]
  },
  {
    "id": "b13",
    "topic": "design",
    "explanation": "Prototyping means building a working model of the database system. Top-down and bottom-up are approaches to designing the data model.",
    "stem": "Which of the following is a building working model of a database system?",
    "choices": [
      "Prototyping",
      "Bottom-up approach",
      "Conceptual database design",
      "Top-down approach"
    ],
    "correct": [
      0
    ],
    "type": "single",
    "refs": [
      {
        "source": "b",
        "number": 13,
        "page": 12
      }
    ]
  },
  {
    "id": "b16",
    "topic": "keys",
    "explanation": "Referential integrity keeps relationships consistent by requiring a reference to point to an existing related row. Authentication identifies who is connecting.",
    "stem": "Mark works as a Database Administrator for DataWorld Inc. The company has a SQL Server database.\nManagement instructs him to ensure that no inconsistent data is entered in the database. Which of the following will help him to accomplish the task?",
    "choices": [
      "Referential integrity",
      "Abstraction",
      "Encryption",
      "Authentication",
      "Native auditing"
    ],
    "correct": [
      0
    ],
    "type": "single",
    "refs": [
      {
        "source": "b",
        "number": 16,
        "page": 15
      }
    ]
  },
  {
    "id": "b19",
    "topic": "objects",
    "explanation": "In this SQL Server example, UPDATE is a DML event. The inserted logical table supplies the new values of the updated rows to the trigger.",
    "stem": "You work as a database developer for www.company.com.com. The company has a database named www.company.com that is hosted on a SQL Server 2008 server. The database includes a table named\nEmployees, which contains the details of the employees. You want to ensure that anytime any data in the\nEmployees table is modified with an UPDATE statement, they are recorded in a table named\nEmployeeChanges. The EmployeeChanges table includes columns to record what the change was, who made the change, and when they made the change. What should you create to meet this need?",
    "choices": [
      "A DDL trigger that queries the updated table",
      "A DML trigger that queries the inserted table",
      "A DDL trigger that queries the inserted table",
      "A DML trigger that queries the updated table"
    ],
    "correct": [
      1
    ],
    "type": "single",
    "refs": [
      {
        "source": "b",
        "number": 19,
        "page": 17
      }
    ]
  },
  {
    "id": "b20",
    "topic": "design",
    "explanation": "The full key is AuthorID plus TitleID, while LiteraryAgent depends on AuthorID alone. That partial dependence violates second normal form.",
    "stem": "Linda works as a Database Designer for Lion Inc. She has been given an assignment to design the database of a publishing company. The database has a table named Author, which has a composite key, AuthorID and\nTitleID. Royalty and LiteraryAgent are the other attributes. The functional dependencies are such that AuthorID\n+ TitleID-> Royalty (i.e. Royalty is functionally dependent on AuthorID and TitleID) and AuthorID-> LiteraryAgent\n(i.e. LiteraryAgent is functionally dependent on AuthorID). Which of the following is true about this table?",
    "choices": [
      "It violates 4NF.",
      "It violates 2NF.",
      "It violates 1NF.",
      "There is no violation."
    ],
    "correct": [
      1
    ],
    "type": "single",
    "refs": [
      {
        "source": "b",
        "number": 20,
        "page": 17
      }
    ]
  },
  {
    "id": "b21",
    "topic": "design",
    "explanation": "Database planning organizes the work so the stages can be carried out efficiently. Requirements collection and object identification are individual activities within that work.",
    "stem": "Which of the following is a management activity that allows the stages of the database application to be realized as efficiently and effectively as possible?",
    "choices": [
      "Database planning",
      "Identifying information for objects",
      "Object identification",
      "Requirements collection and analysis"
    ],
    "correct": [
      0
    ],
    "type": "single",
    "refs": [
      {
        "source": "b",
        "number": 21,
        "page": 18
      }
    ]
  },
  {
    "id": "b23",
    "type": "multiple",
    "topic": "keys",
    "stem": "You work as a Database Developer for GraySoft Inc. You are designing a database to record information about potential customers. You create a table named ProductInquiry for the database.\nYou want to uniquely identify the product in which a customer is interested. Choose the columns on which a PRIMARY KEY constraint needs to be created to accomplish this.",
    "choices": [
      "ProductID",
      "LastInquiredOn",
      "SalesPersonID",
      "InquiryID"
    ],
    "correct": [
      0,
      3
    ],
    "context": [
      {
        "lines": [
          "ProductInquiry: InquiryID, ProductID, LastInquiredOn, SalesPersonID"
        ]
      }
    ],
    "explanation": "The reviewer uses ProductInquiry as a junction table. The InquiryID and ProductID pair identifies one link. The date and salesperson describe that link.",
    "refs": [
      {
        "source": "b",
        "number": 23,
        "page": "19–21"
      }
    ]
  },
  {
    "id": "b24",
    "topic": "security",
    "explanation": "The reviewer uses native auditing to describe regularly extracting audit trails and transferring them for independent review. Encryption protects contents rather than collecting a record of activity.",
    "stem": "Which of the following is the process of extracting trails on a regular basis so that they can be transferred to a designated security system where the database administrators do not have access?",
    "choices": [
      "Native auditing",
      "Abstraction",
      "Database security",
      "Encryption"
    ],
    "correct": [
      0
    ],
    "type": "single",
    "refs": [
      {
        "source": "b",
        "number": 24,
        "page": 21
      }
    ]
  },
  {
    "id": "b25",
    "topic": "objects",
    "explanation": "The reviewer uses a lower fill factor to leave free space on index pages for future inserts. That can reduce the page splits described in the question.",
    "stem": "You manage a large database named Sales. The Sales database contains a table named OrderDetails, which is a heavily transacted table with frequent inserts. Indexes in the table often become fragmented due to excessive page splitting. You want to minimize the amount of fragmentation due to page splits. What should you do?",
    "choices": [
      "Update the statistics on the indexes.",
      "Change the fillfactor for the indexes to 100.",
      "Change the fillfactor for the indexes to 60.",
      "Change the fillfactor for the indexes to 0."
    ],
    "correct": [
      2
    ],
    "type": "single",
    "refs": [
      {
        "source": "b",
        "number": 25,
        "page": 22
      }
    ]
  },
  {
    "id": "b26",
    "topic": "security",
    "explanation": "The MySQL option shown in the reviewer is --skip-networking. It disables TCP/IP connections while allowing local non-TCP access.",
    "stem": "You are the database administrator of a MySQL server that runs on a Windows server. All clients are local clients. For security, you want to disable connections from the remote clients. Which of the following steps will you take to accomplish the task?",
    "choices": [
      "Start the server with the --disable-networking option.",
      "Start the server with the --shared-memory option.",
      "Start the server with the --skip-networking option.",
      "Start the server with the --secure-auth option."
    ],
    "correct": [
      2
    ],
    "type": "single",
    "refs": [
      {
        "source": "b",
        "number": 26,
        "page": 23
      }
    ]
  },
  {
    "id": "b27",
    "topic": "keys",
    "explanation": "A department can employ multiple people, and each employee belongs to one department. The crow’s foot belongs at the Employee end.",
    "stem": "Consider the case of an organization having many departments. Each department has a department head known as senior manager. Several employees are working in a department under the senior manager. Identify the most appropriate ER-diagram that represents the relationship between department and employees.\nA.\nB.\nC.\nD.",
    "choices": [
      "Employee — one marked end; Department — line only",
      "Employee — line only; Department — line only",
      "Employee — one marked end; Department — zero or many",
      "Employee — zero or many; Department — one marked end"
    ],
    "correct": [
      3
    ],
    "type": "single",
    "choiceImages": [
      "figures/department-0.png",
      "figures/department-1.png",
      "figures/department-2.png",
      "figures/department-3.png"
    ],
    "refs": [
      {
        "source": "b",
        "number": 27,
        "page": "23–25"
      }
    ]
  },
  {
    "id": "b30",
    "topic": "design",
    "explanation": "Object identification identifies the key entities to manage. Modeling and relationship identification describe how those entities fit together.",
    "stem": "Smith works as a Database Administrator for DWorlds Inc. The management instructs him to plan a database where identifying the key objects or entities for database management is important. Which of the following database planning steps will help him to accomplish the task?",
    "choices": [
      "Object identification",
      "Gathering information",
      "Identifying the relationships between objects",
      "Object modeling"
    ],
    "correct": [
      0
    ],
    "type": "single",
    "refs": [
      {
        "source": "b",
        "number": 30,
        "page": 26
      }
    ]
  },
  {
    "id": "b31",
    "topic": "security",
    "explanation": "A database transaction is the unit of work used to apply changes together or roll them back after failure. Concurrency control is about coordinating simultaneous access.",
    "stem": "Which of the following provides reliable units of work that allow correct recovery from failures and keeps a database consistent even in cases of system failure?",
    "choices": [
      "Database security",
      "Concurrency control",
      "Two-phase commit",
      "Database transaction"
    ],
    "correct": [
      3
    ],
    "type": "single",
    "refs": [
      {
        "source": "b",
        "number": 31,
        "page": 27
      }
    ]
  },
  {
    "id": "b32",
    "topic": "design",
    "explanation": "The reviewer distinguishes a requirements prototype, which can be discarded after clarifying needs, from an evolutionary prototype, which develops into the working system.",
    "stem": "Which of the following are the types of prototyping strategies? Each correct answer represents a complete solution. Choose two.",
    "choices": [
      "Requirements prototyping",
      "Physical prototyping",
      "Revolutionary prototyping",
      "Evolutionary prototyping"
    ],
    "correct": [
      0,
      3
    ],
    "type": "multiple",
    "refs": [
      {
        "source": "b",
        "number": 32,
        "page": 28
      }
    ]
  },
  {
    "id": "b37",
    "topic": "keys",
    "explanation": "TaskID identifies the task. ProjectID and EmployeeID can occur in multiple task records, and SSN describes the employee.",
    "stem": "You work as a Database Designer for Hitech Inc. You are designing a database named Project. The company takes projects from outside and divides them into tasks (design, coding, etc.). Each task is assigned to only one employee. You want to use a primary key constraint to uniquely define each row in a table named Task. The tables are given below:\nWhich of the following attributes can be a primary key in the Task table?",
    "choices": [
      "TaskID",
      "ProjectID",
      "EmployeeID",
      "SocialSecurityNumber (SSN)"
    ],
    "correct": [
      0
    ],
    "type": "single",
    "context": [
      {
        "lines": [
          "Employee: EmployeeID (key), SocialSecurityNumber, Name, JoiningDate",
          "Project: ProjectID (key), ProjectName, ProjectStartingDate, ProjectEndDate, EmployeeID",
          "Task: TaskID, ProjectID, EmployeeID, SocialSecurityNumber"
        ]
      }
    ],
    "refs": [
      {
        "source": "b",
        "number": 37,
        "page": "31–32"
      }
    ]
  },
  {
    "id": "b39",
    "topic": "data",
    "explanation": "SQL Server's datetimeoffset stores a date and time with a UTC offset in a single column. The other single-column types listed omit the offset.",
    "stem": "You manage a database named Exams accessed via a website. The website is regularly accessed by users in different countries. You are redesigning a table named History that records when users have purchased and taken online exams. You need one of the columns in the History table to record what time of day that a user has taken an exam. Additionally, you need this column to have time zone awareness. What data type should you use?",
    "choices": [
      "datetimeoffset",
      "datetime",
      "Use two different columns with one column of datetime, and the second column indicating the UTC offset",
      "datetime2"
    ],
    "correct": [
      0
    ],
    "type": "single",
    "refs": [
      {
        "source": "b",
        "number": 39,
        "page": 33
      }
    ]
  },
  {
    "id": "b40",
    "topic": "keys",
    "explanation": "The game and player IDs together identify the enrollment. Player attributes repeat for the same player, and multiple players in a game could have the same age.",
    "stem": "You are designing a database for a sports hostel. In the hostel, a player can be enrolled for multiple games.\nYou are working on a relation shown in the image below:\nWhich of the following candidate keys would best serve as the primary key?",
    "choices": [
      "P_ID and P_DOB",
      "Game_ID and P_ID",
      "Game_ID and P_Age",
      "P_ID and P_Age"
    ],
    "correct": [
      1
    ],
    "type": "single",
    "context": [
      {
        "headers": [
          "Game_ID",
          "P_ID",
          "P_Age",
          "P_DOB"
        ],
        "rows": [
          [
            "001",
            "3011",
            "25",
            "2-2-1991"
          ],
          [
            "001",
            "3012",
            "23",
            "3-4-1993"
          ],
          [
            "003",
            "5078",
            "24",
            "3-3-1992"
          ],
          [
            "004",
            "3011",
            "25",
            "2-2-1991"
          ],
          [
            "005",
            "7023",
            "24",
            "12-8-1992"
          ]
        ]
      }
    ],
    "refs": [
      {
        "source": "b",
        "number": 40,
        "page": 34
      }
    ]
  },
  {
    "id": "b41",
    "topic": "design",
    "explanation": "The question describes independent multivalued relationships and asks to represent them separately. That is the 4NF issue described in the guide.",
    "stem": "You work as a Database Administrator for Dowtech Inc. A table named StudentInformation exists in a database. The table has columns named student_names, student_marks, and student_courses. Some students who have opted for various courses have got different marks in them. This implies that the table has two many-to-many relationships. You have to ensure that these two relationships are not represented in a single table and that the student_name column exists in both tables. Which of the following normal forms will you use to represent these relationships in the tables?",
    "choices": [
      "4 NF",
      "3 NF",
      "2 NF",
      "1 NF"
    ],
    "correct": [
      0
    ],
    "type": "single",
    "refs": [
      {
        "source": "b",
        "number": 41,
        "page": 34
      }
    ]
  },
  {
    "id": "b42",
    "topic": "sql",
    "explanation": "SQL is the standard language for working with relational databases. DDL is one category within SQL.",
    "stem": "Which of the following is an ANSI approved language for communicating and managing data in a relational database management system (RDBMS)?",
    "choices": [
      "SQL",
      "QL",
      "DDL",
      "XML"
    ],
    "correct": [
      0
    ],
    "type": "single",
    "refs": [
      {
        "source": "b",
        "number": 42,
        "page": 35
      }
    ]
  },
  {
    "id": "b43",
    "topic": "data",
    "explanation": "Degree means the number of columns. This table has P_ID, First_Name, Last_Name, and Score.",
    "stem": "Examine the following table:\nWhat is the degree of this table?",
    "choices": [
      "20",
      "25",
      "5",
      "4"
    ],
    "correct": [
      3
    ],
    "type": "single",
    "context": [
      {
        "headers": [
          "P_ID",
          "First_Name",
          "Last_Name",
          "Score"
        ],
        "rows": [
          [
            "001",
            "Sharon",
            "Hayes",
            "25"
          ],
          [
            "002",
            "James",
            "Welch",
            "23"
          ],
          [
            "003",
            "Rick",
            "Stuart",
            "24"
          ],
          [
            "004",
            "Tim",
            "May",
            "25"
          ],
          [
            "005",
            "Mark",
            "Smith",
            "24"
          ]
        ]
      }
    ],
    "refs": [
      {
        "source": "b",
        "number": 43,
        "page": 36
      }
    ]
  },
  {
    "id": "b44",
    "topic": "queries",
    "explanation": "SELECT names the three requested attributes. ORDER BY Totalsales sorts the returned rows in ascending order by default. MAX would return an aggregate instead of each dealer.",
    "stem": "A company named Rel Inc. has many authorized dealers across the country who sell their products. The Sales\nManager of the company wants to see the details of the authorized dealers, including the name, region, and total sales in ascending order of sales. Which of the following queries should be issued to get the desired output?",
    "choices": [
      "SELECT MAX (Totalsales)\nFROM Dealer",
      "SELECT\nFROM Dealer",
      "SELECT *\nFROM Dealer\nWHERE MAX (Totalsales)",
      "SELECT Name, Region, Totalsales\nFROM Dealer\nORDER BY Totalsales"
    ],
    "correct": [
      3
    ],
    "type": "single",
    "refs": [
      {
        "source": "b",
        "number": 44,
        "page": 37
      }
    ]
  },
  {
    "id": "b47",
    "topic": "keys",
    "explanation": "A composite key uses two or more columns together. A primary key or foreign key can be composite.",
    "stem": "Which of the following statements is true regarding a composite key in a table?",
    "choices": [
      "It is a primary key.",
      "It is a primary or foreign key that consists of two or more attributes of the table.",
      "It is a combination of the primary key and the foreign key.",
      "It is a foreign key."
    ],
    "correct": [
      1
    ],
    "type": "single",
    "refs": [
      {
        "source": "b",
        "number": 47,
        "page": "38–39"
      }
    ]
  },
  {
    "id": "b48",
    "topic": "data",
    "explanation": "Cardinality is the number of rows. Deleting Mark’s row reduces cardinality by one while keeping the same columns and data domains.",
    "stem": "Examine the following table:\nIn the table, you deleted the record of Mark Smith. Which of the following will change as a result?",
    "choices": [
      "Degree of the table",
      "Cardinality of the table",
      "Domain of the table",
      "Attribute of the table"
    ],
    "correct": [
      1
    ],
    "type": "single",
    "context": [
      {
        "headers": [
          "P_ID",
          "First_Name",
          "Last_Name",
          "Score"
        ],
        "rows": [
          [
            "001",
            "Sharon",
            "Hayes",
            "25"
          ],
          [
            "002",
            "James",
            "Welch",
            "23"
          ],
          [
            "003",
            "Rick",
            "Stuart",
            "24"
          ],
          [
            "004",
            "Tim",
            "May",
            "25"
          ],
          [
            "005",
            "Mark",
            "Smith",
            "24"
          ]
        ]
      }
    ],
    "refs": [
      {
        "source": "b",
        "number": 48,
        "page": 39
      }
    ]
  },
  {
    "id": "b49",
    "topic": "objects",
    "explanation": "An AFTER UPDATE trigger on ExamQuestions runs after constraint checks and uses inserted.ExamID to identify the parent Exams rows to update. The trigger must attach to the table whose updates it watches.",
    "stem": "You are a database developer for a database named Sales hosted on a SQL Server 2008 server. The Sales database includes the Exams and\nExamQuestions tables. If any questions are modified for an exam, you need to ensure that the\nExamModifiedDate in the Exams table is updated with the date and time of the update. The ExamQuestions table includes an INSTEAD OF trigger that records when and who last modified each question. Therefore, you decide to create a trigger. You only want the trigger to fire if a constraint violation has not occurred.\nWhich of the following code will create the trigger to meet your goals?",
    "choices": [
      "CREATE TRIGGER trgExamQuestionsModified\nON dbo.ExamQuestions\nINSTEAD OF UPDATE NOT FOR REPLICATION\nAS\nUPDATE Exams\nSET ExamModifiedDate = GetDate()\nFROM inserted\nWHERE inserted.ExamID = Exams.ExamID",
      "CREATE TRIGGER trgExamQuestionsModified\nON dbo.ExamQuestions\nAFTER UPDATE NOT FOR REPLICATION\nAS\nUPDATE Exams\nSET ExamModifiedDate = GetDate()\nFROM inserted\nWHERE inserted.ExamID = Exams.ExamID",
      "CREATE TRIGGER trgExamQuestionsModified\nON dbo.ExamQuestions\nAFTER UPDATE FOR REPLICATION\nAS\nUPDATE Exams\nSET ExamModifiedDate = GetDate()\nFROM inserted\nWHERE inserted.ExamID = Exams.ExamID",
      "CREATE TRIGGER trgExamQuestionsModified\nON dbo.Exams\nAFTER UPDATE NOT FOR REPLICATION\nAS\nUPDATE Exams\nSET ExamModifiedDate = GetDate()\nFROM inserted\nWHERE inserted.ExamID = Exams.ExamID"
    ],
    "correct": [
      1
    ],
    "type": "single",
    "refs": [
      {
        "source": "b",
        "number": 49,
        "page": 40
      }
    ]
  },
  {
    "id": "b50",
    "topic": "keys",
    "explanation": "Managers are employees in the same entity. The ManagerIdentityNumber can reference another employee in the same table, so one table can represent both roles.",
    "stem": "Philandrio Inc. is one of the largest drug manufacturing companies in the world. It has many offices worldwide.\nEach office has a manpower of approximately 14,000. The managers themselves are employees in the company. You are building a database for the company's Human Resources Department (HRD). You want to track the following attributes for each employee, and at the same time, eliminate duplicate entries and minimize data storage wherever possible.\nFirstName\nMiddleName\nLastName\nEmployeeIdentityNumber\nAddress\nDate_ of_ Hire\nDepartment\nSalary\nManagerIdentityNumber\nWhich of the following is the appropriate table detail sufficient to track the above attributes, correctly and efficiently?",
    "choices": [
      "Only one table, Employee",
      "Three tables, Employee, Manager, and a table to link both these entities",
      "Two tables, Employee and Manager",
      "Either two or three tables"
    ],
    "correct": [
      0
    ],
    "type": "single",
    "refs": [
      {
        "source": "b",
        "number": 50,
        "page": 41
      }
    ]
  },
  {
    "id": "i8",
    "type": "single",
    "topic": "queries",
    "stem": "Which SQL statement will return the country and number of orders in each country where the number of orders is less than 50?\norderID represents an individual order, Country represents the country, and Orders represents the number of orders.",
    "choices": [
      "SELECT Country, orderID\nFROM Orders\nWHERE COUNT(orderID) < 50;\nGROUP BY Country;",
      "SELECT COUNT(orderID), Country\nFROM Orders\nHAVING COUNT(orderID) < 50;\nGROUP BY Country",
      "SELECT COUNT(orderID), Country\nFROM Orders\nGROUP BY Country\nHAVING COUNT(orderID) < 50;",
      "SELECT Country, orderID\nFROM Orders\nGROUP BY Country\nWHERE COUNT(orderID) < 50;"
    ],
    "correct": [
      2
    ],
    "codeChoices": true,
    "explanation": "GROUP BY Country produces one group per country. COUNT(orderID) counts orders in the group, and HAVING keeps only groups under 50. WHERE filters individual rows before grouping.",
    "refs": [
      {
        "source": "i",
        "number": 28,
        "page": 8
      },
      {
        "source": "i",
        "number": 13,
        "page": 25
      }
    ]
  },
  {
    "id": "i24",
    "type": "single",
    "topic": "data",
    "stem": "A stored procedure contains the following query.\nThe stored procedure returns all null values. You verify that there is data in the Person table.\nWhat is likely the cause of this problem?",
    "context": [
      {
        "code": "SELECT 'Greetings ' + Prefix + ' ' + FirstName FROM Person;"
      }
    ],
    "choices": [
      "You must specify the JOIN keyword in the SELECT statement.",
      "The Prefix or FirstName columns have null values.",
      "The plus (+) operator cannot be used to append character data.",
      "You must specify the NULLIF keyword in the query."
    ],
    "correct": [
      1
    ],
    "explanation": "In the SQL Server behavior shown, concatenation with + yields NULL if an input is NULL. A row can exist while Prefix or FirstName is missing.",
    "refs": [
      {
        "source": "i",
        "number": 19,
        "page": 24
      }
    ]
  },
  {
    "id": "i13b",
    "type": "match",
    "topic": "queries",
    "stem": "A table named PlayerStat contains the following fields.\nYou need to display the total number of points per player on the team whose ID is 1.",
    "rows": [
      "Code segment 1",
      "Code segment 2",
      "Code segment 3",
      "Code segment 4"
    ],
    "choices": [
      "PlayerID",
      "TeamID",
      "SUM(Points)",
      "COUNT",
      "WHERE",
      "HAVING",
      "GROUP BY"
    ],
    "correct": [
      2,
      4,
      6,
      0
    ],
    "explanation": "SUM(Points) totals each player’s points. WHERE filters the rows to TeamID 1 before GROUP BY PlayerID creates a group for each player.",
    "context": [
      {
        "headers": [
          "Field",
          "Data Type",
          "Allow Nulls"
        ],
        "rows": [
          [
            "PlayerID",
            "INT",
            "FALSE"
          ],
          [
            "TeamID",
            "INT",
            "FALSE"
          ],
          [
            "GameDate",
            "DATETIME",
            "TRUE"
          ],
          [
            "Points",
            "INT",
            "TRUE"
          ]
        ]
      },
      {
        "code": "SELECT PlayerID,\n       [1]\nFROM PlayerStat\n[2] TeamID = 1\n[3] [4]"
      }
    ],
    "refs": [
      {
        "source": "i",
        "number": 34,
        "page": "13–14"
      }
    ]
  },
  {
    "id": "i20a",
    "type": "single",
    "topic": "data",
    "stem": "You work at a coffee shop. They ask you to set up a website that stores charges on purchases.\nYou need to recommend a data type in a database table to run financial functions against the charged amounts. Which data type should you recommend?",
    "choices": [
      "binary",
      "varchar",
      "decimal",
      "bit"
    ],
    "correct": [
      2
    ],
    "explanation": "Decimal can store exact fractional amounts for financial calculations. Varchar stores text, and bit stores a binary flag. The printed answer points to varchar, which is inconsistent with the type requirement.",
    "refs": [
      {
        "source": "i",
        "number": 3,
        "page": 20
      }
    ]
  },
  {
    "id": "i22b",
    "type": "single",
    "topic": "queries",
    "stem": "The Products table contains the following data:\nWhich query will retrieve ItemName and Price when chocolate appears in the ItemDescription column?",
    "context": [
      {
        "headers": [
          "ItemNumber",
          "ItemName",
          "ItemDescription",
          "Price"
        ],
        "rows": [
          [
            "1",
            "Bonbon Box",
            "Chocolate Truffles, Black Forest Truffles, and Cherry Bonbons",
            "24.95"
          ],
          [
            "2",
            "Brownie Mini Bites",
            "Caramel Nut, German Chocolate, Chocolate Swirl, and Double Dutch Brownies",
            "14.95"
          ],
          [
            "3",
            "Cappuccino Companion Collection",
            "Tasty treats to accompany your favorite java. Includes Strawberry Thumbprints, Chocolate Chip Cookies, and Biscotti.",
            "21.50"
          ],
          [
            "4",
            "Citrus Cooler Gift Box",
            "Refreshing citrus cookies, including Orange Chiffon Meltaways, Key Lime Bars, Lemon Coolers, and Tangerine Coconut Smoothies",
            "19.99"
          ],
          [
            "5",
            "Fruit Jewels Assortment",
            "Fruity Favorites, including Apricot Jewels, Cherry Bonbons, Coconut Patties, and Strawberry Thumbprints",
            "29.99"
          ]
        ]
      }
    ],
    "choices": [
      "SELECT ItemName, Price\nFROM Products\nWHERE ItemDescription LIKE 'chocolate';",
      "SELECT ItemName, Price\nFROM Products\nWHERE ItemDescription IN '%chocolate%';",
      "SELECT ItemName, Price\nFROM Products\nWHERE ItemDescription LIKE '%chocolate%';",
      "SELECT ItemName, Price\nFROM Products\nWHERE ItemDescription = 'chocolate';"
    ],
    "correct": [
      2
    ],
    "codeChoices": true,
    "explanation": "LIKE with % on both sides finds the word inside a longer description. Equality and LIKE without wildcards do not look for an embedded substring.",
    "refs": [
      {
        "source": "i",
        "number": null,
        "page": 22
      }
    ]
  }
];

export const flagged = [
  {
    "id": "a5",
    "title": "Which key uniquely identifies a row in a table?",
    "reason": "Both a primary key and a superkey can uniquely identify a row. The question offers both without asking for the designated key.",
    "refs": [
      {
        "source": "a",
        "number": 5,
        "page": 3
      },
      {
        "source": "aa",
        "number": 5,
        "page": 3
      }
    ]
  },
  {
    "id": "a48",
    "title": "Which two keys establish a relationship between two tables? (Choose two.)",
    "reason": "The guide’s textbook example pairs primary and foreign keys, but another option names a candidate key, which can also be the referenced key. The wording does not make the pair unique.",
    "refs": [
      {
        "source": "a",
        "number": 48,
        "page": 20
      },
      {
        "source": "aa",
        "number": 48,
        "page": 20
      }
    ]
  },
  {
    "id": "a79",
    "title": "The following graphic shows the components of a SQL Server application. You access the SQL Server",
    "reason": "The printed key selects the browser client as the first defense against SQL injection. The phrase “first line” is ambiguous between where a check can occur and where validation can actually be enforced.",
    "refs": [
      {
        "source": "a",
        "number": 79,
        "page": 33
      },
      {
        "source": "aa",
        "number": 79,
        "page": 33
      }
    ]
  },
  {
    "id": "a92",
    "title": "You have a database table that stores information about school attendance.",
    "reason": "The student-name requirement allows either CHAR or VARCHAR. Varying sample lengths make VARCHAR practical, but the prompt does not require variable-width storage. The key accepts only VARCHAR.",
    "refs": [
      {
        "source": "a",
        "number": 92,
        "page": "41–43"
      },
      {
        "source": "aa",
        "number": 92,
        "page": "41–43"
      }
    ]
  },
  {
    "id": "a93",
    "title": "Instructions: For each of the following statements, select Yes if the statement is true. Otherwise, select No.",
    "reason": "The key says NUMERIC contains only numbers with decimal places. A NUMERIC declaration can have zero scale, so this statement is misleading without a specific declaration.",
    "refs": [
      {
        "source": "a",
        "number": 93,
        "page": "43–44"
      },
      {
        "source": "aa",
        "number": 93,
        "page": "43–44"
      }
    ]
  },
  {
    "id": "a106",
    "title": "You work at a restaurant and they ask you to help them with a data issue.",
    "reason": "The recipe rows do not establish the relevant functional dependencies. The printed answer of three tables cannot be determined from the data shown.",
    "refs": [
      {
        "source": "a",
        "number": 106,
        "page": "50–51"
      },
      {
        "source": "aa",
        "number": 106,
        "page": "50–51"
      }
    ]
  },
  {
    "id": "a108",
    "title": "Instructions: For each of the following statements, select Yes if the statement is true. Otherwise, select No.",
    "reason": "The clustered-index key contradicts the description in the guide. The image also says “sorts and stores the data columns,” making it unclear whether it is testing row order or wording.",
    "refs": [
      {
        "source": "a",
        "number": 108,
        "page": "52–53"
      },
      {
        "source": "aa",
        "number": 108,
        "page": "52–53"
      }
    ]
  },
  {
    "id": "a116",
    "title": "The following illustration shows backup strategies that use the simple recovery model and the full recovery",
    "reason": "Part of the full-recovery diagram is cut off on the right edge. The page shows selected choices but the question explicitly refers to the complete diagram.",
    "refs": [
      {
        "source": "a",
        "number": 116,
        "page": "57–58"
      },
      {
        "source": "aa",
        "number": 116,
        "page": "57–58"
      }
    ]
  },
  {
    "id": "a119",
    "title": "You have two tables named Cars and Color as defined below. The two tables are related by ColorId.",
    "reason": "The prompt names the right table Color, but the query joins Colors. The printed row count assumes they are the same table.",
    "refs": [
      {
        "source": "a",
        "number": 119,
        "page": "59–60"
      },
      {
        "source": "aa",
        "number": 119,
        "page": "59–60"
      }
    ]
  },
  {
    "id": "a124",
    "title": "Instructions: For each of the following statements, select Yes if the statement is true. Otherwise, select No.",
    "reason": "“SQL Server Role” can mean a server role or a database role. The source treats the unqualified term as always server-level.",
    "refs": [
      {
        "source": "a",
        "number": 124,
        "page": "62–63"
      },
      {
        "source": "aa",
        "number": 124,
        "page": "62–63"
      }
    ]
  },
  {
    "id": "a125",
    "title": "This question requires that you evaluate the underlined text to determine if it is correct.",
    "reason": "The choices give pairs of ports, but the item calls them ports “to secure” SQL Server. It omits which services and protocols the numbers apply to.",
    "refs": [
      {
        "source": "a",
        "number": 125,
        "page": 63
      },
      {
        "source": "aa",
        "number": 125,
        "page": 63
      }
    ]
  },
  {
    "id": "a138",
    "title": "You are structuring a table in a relational database.",
    "reason": "The key assumes a mathematical relation with unique rows. SQL tables can contain duplicates if no relevant constraint is declared. The source does not specify which meaning to grade.",
    "refs": [
      {
        "source": "a",
        "number": 138,
        "page": "70–71"
      },
      {
        "source": "aa",
        "number": 138,
        "page": "70–71"
      },
      {
        "source": "i",
        "number": 23,
        "page": 3
      }
    ]
  },
  {
    "id": "a139",
    "title": "You have a database that contains 10 terabytes of data. You need to back up the database every two hours.",
    "reason": "The printed partial backup choice is unexplained. The right strategy depends on the database system, change rate, and restore requirements.",
    "refs": [
      {
        "source": "a",
        "number": 139,
        "page": 71
      },
      {
        "source": "aa",
        "number": 139,
        "page": 71
      }
    ]
  },
  {
    "id": "b4",
    "title": "Consider the case of a fruit juice company. The company manufactures fruit juices and supplies them to",
    "reason": "The source keys the missing VARCHAR length but mixes type syntax across SQL dialects. The question provides no dialect, and the invalid line can depend on which system is assumed.",
    "refs": [
      {
        "source": "b",
        "number": 4,
        "page": 4
      }
    ]
  },
  {
    "id": "b6",
    "title": "You work as a Software Developer for ArchiTech Inc. You plan to create a well-designed database for the",
    "reason": "The drag-and-drop list is clipped in the PDF. Several candidate rules cannot be read in full.",
    "refs": [
      {
        "source": "b",
        "number": 6,
        "page": "5–7"
      }
    ]
  },
  {
    "id": "b8",
    "title": "You work as a Database Designer for SoftTech Inc. You have developed the conceptual design of the database",
    "reason": "The conceptual diagram omits the relationship cardinality. The proposed foreign key placement works for the later one-to-many version, but that cardinality is missing from the question diagram.",
    "refs": [
      {
        "source": "b",
        "number": 8,
        "page": "8–9"
      }
    ]
  },
  {
    "id": "b10",
    "title": "You work as the Database Administrator for www.company.com.com. All servers on the",
    "reason": "The source assumes a legacy SQL Server threat scenario and does not show how the stored procedure uses the inputs. Its requested single action depends on that missing detail.",
    "refs": [
      {
        "source": "b",
        "number": 10,
        "page": 10
      }
    ]
  },
  {
    "id": "b14",
    "title": "You are the database administrator for a MySQL database server. The network contains new and old (pre-4.1)",
    "reason": "The answer depends on old MySQL password formats and flags for a pre-4.1 compatibility scenario. The question does not establish a supported server version.",
    "refs": [
      {
        "source": "b",
        "number": 14,
        "page": 13
      }
    ]
  },
  {
    "id": "b15",
    "title": "Remo works as a Database Designer for Tech Inc. He wants to create a table named Product. He issues the",
    "reason": "The printed SQL is missing TABLE and a comma. The proposed answer also depends on dialect behavior for VARCHAR without a length.",
    "refs": [
      {
        "source": "b",
        "number": 15,
        "page": 14
      }
    ]
  },
  {
    "id": "b17",
    "title": "You work as a Database Designer for Netwell Inc. The database has a table named Project, which is depicted",
    "reason": "The displayed Project rows do not reliably show a full TaskID column, and the key selects both 2NF and 3NF without clear dependencies for the claimed violations.",
    "refs": [
      {
        "source": "b",
        "number": 17,
        "page": "15–16"
      }
    ]
  },
  {
    "id": "b18",
    "title": "Which of the following statements about rebuilding an index is true?",
    "reason": "The behavior of ONLINE and NOLOGGING depends on the database engine and index rebuild operation. The question does not identify those conditions.",
    "refs": [
      {
        "source": "b",
        "number": 18,
        "page": 16
      }
    ]
  },
  {
    "id": "b22",
    "title": "You work as a Database Administrator for Bell Ceramics Inc. An employee of the company has fired a query,",
    "reason": "The question does not identify why the INSERT failed. The reviewer assumes space or permissions, but the symptom can also result from other causes among the choices.",
    "refs": [
      {
        "source": "b",
        "number": 22,
        "page": 19
      }
    ]
  },
  {
    "id": "b28",
    "title": "Which of the following are DML commands? Each correct answer represents a complete solution.",
    "reason": "The reviewer groups SELECT INTO with DML even though its classification depends on how the system treats creation of the destination table. The guide does not settle that scope.",
    "refs": [
      {
        "source": "b",
        "number": 28,
        "page": 25
      }
    ]
  },
  {
    "id": "b29",
    "title": "Which of the following commands can be used to change the authorization type in DB2 9? Each correct answer",
    "reason": "The command names are specific to DB2 9. The supplied materials do not establish a consistent basis for the choose-all key.",
    "refs": [
      {
        "source": "b",
        "number": 29,
        "page": 26
      }
    ]
  },
  {
    "id": "b33",
    "title": "Which of the following commands cannot be rolled back? Each correct answer represents a complete solution.",
    "reason": "Whether TRUNCATE can be rolled back depends on the database engine. The question names no engine, so its two-answer key cannot be applied consistently.",
    "refs": [
      {
        "source": "b",
        "number": 33,
        "page": 28
      }
    ]
  },
  {
    "id": "b34",
    "title": "What is the ideal time to back up dynamic log files?",
    "reason": "The choices “server is stopped” and “server is shut down” overlap. The question does not identify the database system or its log backup behavior.",
    "refs": [
      {
        "source": "b",
        "number": 34,
        "page": 29
      }
    ]
  },
  {
    "id": "b35",
    "title": "Two tables, namely, OrderItem and Item are depicted below in which all attributes mentioned therein",
    "reason": "The explanation says OrderNumber is the whole primary key but keys a 2NF violation. A partial dependency requires a composite key, so the shown schema and printed reasoning conflict.",
    "refs": [
      {
        "source": "b",
        "number": 35,
        "page": "30–31"
      }
    ]
  },
  {
    "id": "b36",
    "title": "You are the database administrator for a MySQL database. The database server is installed on a Unix system.",
    "reason": "The commands print /ust/share/zoneinfo while the prompt says /usr/share/zoneinfo. None of the printed choices consistently matches the path in the question.",
    "refs": [
      {
        "source": "b",
        "number": 36,
        "page": 31
      }
    ]
  },
  {
    "id": "b45",
    "title": "You work as the Database Administrator for a MySQL database server. In an hour or so, you are able to bring a",
    "reason": "The question asks for recovery from damaged InnoDB tables without describing the damage or specifying whether a usable backup exists. The needed operation depends on those details.",
    "refs": [
      {
        "source": "b",
        "number": 45,
        "page": 37
      }
    ]
  },
  {
    "id": "b46",
    "title": "You have developed a stored procedure named usp_GetEmp that accepts an employee number as a",
    "reason": "The appropriate SQL Server execution context depends on existing permissions and ownership. The question does not establish enough of that configuration to verify the choice.",
    "refs": [
      {
        "source": "b",
        "number": 46,
        "page": 38
      }
    ]
  },
  {
    "id": "i2",
    "title": "ChapterLanguage composite key",
    "reason": "LanguageId 5 is repeated for two locales, and LanguageName is also repeated. The study guide calls out the inconsistent data and printed answer.",
    "refs": [
      {
        "source": "i",
        "number": 22,
        "page": 2
      }
    ]
  },
  {
    "id": "i9",
    "title": "Filter orders by date and state",
    "reason": "The prompt says “after January 2017,” but every choice compares against January 1. None reliably excludes the whole month.",
    "refs": [
      {
        "source": "i",
        "number": 29,
        "page": 9
      }
    ]
  },
  {
    "id": "i10",
    "title": "Add Prefix to Person",
    "reason": "The printed key says the table is empty. Adding a NOT NULL column without a default normally fails when the table already contains rows. The engine and table state are unstated.",
    "refs": [
      {
        "source": "i",
        "number": 30,
        "page": 10
      }
    ]
  },
  {
    "id": "i15",
    "title": "Flight arrival filter",
    "reason": "The dropdowns do not show their full option lists, and parts of the date and sort clauses are unreadable.",
    "refs": [
      {
        "source": "i",
        "number": 35,
        "page": 15
      }
    ]
  },
  {
    "id": "i19",
    "title": "Count occurrences of Sample Movie",
    "reason": "The PDF covers part of an answer choice. The printed key changes COUNT, which leaves the ORDER BY and GROUP BY sequencing problem unresolved.",
    "refs": [
      {
        "source": "i",
        "number": 19,
        "page": 19
      }
    ]
  },
  {
    "id": "i20b",
    "title": "Student enrollment and graduation report",
    "reason": "An overlay hides part of the SQL. The study guide also notes that the options abbreviate the year boundary needed for the requested report.",
    "refs": [
      {
        "source": "i",
        "number": null,
        "page": 20
      }
    ]
  },
  {
    "id": "i21a",
    "title": "Join Students and Courses",
    "reason": "The printed answer points to syntax that omits the ON condition, and part of the selected choice is overlaid. The query options cannot be used as a reliable key.",
    "refs": [
      {
        "source": "i",
        "number": null,
        "page": 21
      }
    ]
  },
  {
    "id": "i22a",
    "title": "Identify a DML statement",
    "reason": "The screenshot offers both INSERT and SELECT as separate choices, although the guide classifies both as DML. The single printed answer cannot resolve that conflict.",
    "refs": [
      {
        "source": "i",
        "number": null,
        "page": 22
      }
    ]
  },
  {
    "id": "i23b",
    "title": "Pet competition normalization",
    "reason": "Parts of the screenshot are blurred. The table sample also does not establish the keys and dependencies needed to verify the claimed normal form.",
    "refs": [
      {
        "source": "i",
        "number": null,
        "page": 23
      }
    ]
  }
];

export const duplicates = [
  {
    "count": 140,
    "description": "Database-Reviewer-1.pdf reproduces the entire 98-364-2.pdf bank byte for byte."
  },
  {
    "count": 37,
    "description": "Repeated scenarios, reordered answer choices, and close rewrites are combined. The original PDF citations are retained on the corresponding item."
  }
];
