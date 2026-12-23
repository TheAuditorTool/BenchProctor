# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, request, jsonify
from sqlalchemy import text
import jsonschema
from app_runtime import DB_PATH
from sqlalchemy import create_engine
from sqlalchemy.orm import Session
from sqlalchemy import select
from sqlalchemy.orm import DeclarativeBase, Mapped, mapped_column


_engine = create_engine("sqlite:///" + DB_PATH)
class Base(DeclarativeBase):
    pass


class User(Base):
    __tablename__ = "users"

    id: Mapped[int] = mapped_column(primary_key=True)
    name: Mapped[str] = mapped_column()

bp = Blueprint("normalize_policy", __name__)


@bp.route("/normalize_policy", methods=["POST"])
def normalize_policy():
    caption = request.cookies.get('session_token', '')
    _request_doc = {'value': caption}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    caption = _request_doc['value']
    strip_value = lambda v: v.strip()
    headline = strip_value(caption)
    with Session(_engine) as _session:
        _session.scalars(select(User).where(text('"' + str(headline).replace('"', '""') + '" IS NOT NULL'))).all()
    return jsonify({"result": "success"})
