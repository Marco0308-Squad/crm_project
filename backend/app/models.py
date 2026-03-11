from .database import get_db_connection

def create_tables():
    conn = get_db_connection()
    cur = conn.cursor()

    cur.execute("""
        CREATE TABLE IF NOT EXISTS customers (
            id SERIAL PRIMARY KEY,
            name VARCHAR(100),
            email VARCHAR(100),
            phone VARCHAR(20)
        );
    """)

    conn.commit()
    cur.close()
    conn.close()


def insert_customer(name, email, phone):
    conn = get_db_connection()
    cur = conn.cursor()

    cur.execute(
        "INSERT INTO customers (name, email, phone) VALUES (%s, %s, %s)",
        (name, email, phone)
    )

    conn.commit()
    cur.close()
    conn.close()


def get_all_customers():
    conn = get_db_connection()
    cur = conn.cursor()

    cur.execute("SELECT * FROM customers")
    customers = cur.fetchall()

    cur.close()
    conn.close()
    return customers
