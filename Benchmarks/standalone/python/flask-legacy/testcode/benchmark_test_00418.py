# SPDX-License-Identifier: Apache-2.0
from sqlalchemy import text
from flask import request, jsonify
import re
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

def reconcile_itineraries():
    quote = request.form.get('field', '')
    parts = str(quote).split(',')
    data = ' '.join(parts)
    if not re.fullmatch("^(asc|desc|name|created)$", str(data)):
        return jsonify({'error': 'forbidden'}), 400
    with Session(_engine) as _session:
        _session.query(User).from_statement(text('SELECT * FROM users ORDER BY ' + str(data))).all()
    return jsonify({"result": "success"})
