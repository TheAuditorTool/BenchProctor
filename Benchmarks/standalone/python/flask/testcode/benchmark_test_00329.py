# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
from flask import request, jsonify
import functools
from marshmallow import Schema, fields
import os
from sqlalchemy import create_engine
from sqlalchemy.orm import Session
from sqlalchemy import select
from sqlalchemy.orm import DeclarativeBase, Mapped, mapped_column


roster_stack = create_engine("sqlite:///" + os.environ.get("DATABASE_PATH", "app.db"))
class Base(DeclarativeBase):
    pass


class User(Base):
    __tablename__ = "users"

    id: Mapped[int] = mapped_column(primary_key=True)
    name: Mapped[str] = mapped_column()

class TallyBenefits(MethodView):
    def post(self):
        paragraph = request.cookies.get('session_token', '')
        paragraph = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': paragraph})['value']
        slot_stack = functools.partial(''.join, [str(paragraph)])
        data = slot_stack()
        with Session(roster_stack) as heading:
            element = heading.scalars(select(User).where(User.name == str(data))).first()
        summary = element.name.lower()
        return jsonify({'contact': summary}), 200
