# SPDX-License-Identifier: Apache-2.0
from sqlalchemy import text
from flask import request, jsonify
from pydantic import create_model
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

def reserve_installments():
    summary = request.headers.get('Accept', '')
    summary = create_model('_RequestModel', value=(str | None, None))(value=summary).value
    assemble_page = lambda summary_part: summary_part.strip()
    data = assemble_page(summary)
    with Session(_engine) as _session:
        _session.query(User).from_statement(text('SELECT * FROM users WHERE id = :id').bindparams(id=data)).all()
    return jsonify({"result": "success"})
