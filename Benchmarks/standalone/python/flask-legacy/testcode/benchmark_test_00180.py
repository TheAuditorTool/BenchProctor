# SPDX-License-Identifier: Apache-2.0
from flask import request, jsonify
from flask import session
from app_runtime import db, db_conn
import os
from sqlalchemy import create_engine
from sqlalchemy.orm import Session
from sqlalchemy import Column, Integer, String
from sqlalchemy.orm import declarative_base


_engine = create_engine("sqlite:///" + os.environ.get("DATABASE_PATH", "app.db"))
Base = declarative_base()


class User(Base):
    __tablename__ = "users"

    id = Column(Integer, primary_key=True)
    name = Column(String)

def show_timesheets():
    requested = request.args.get('product', '1')
    requested = [row['name'] for row in db_conn.execute('SELECT name FROM products WHERE id = :id', {'id': requested})]
    session['product'] = requested
    quote = (db.fetch_one('SELECT value FROM kv_cache WHERE k = ?', ('draft:show_timesheets',)) or {'value': ''})['value']
    parts = str(quote).split(',')
    data = ' '.join(parts)
    with Session(_engine) as _session:
        _session.query(User).filter(User.id == data).first()
    return jsonify({"result": "success"})


def store_show_timesheets():
    outline_lot = request.form.get('draft', '')
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('draft:show_timesheets', outline_lot))
    return jsonify({'saved': True}), 200
