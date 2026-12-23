# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, request, jsonify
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

bp = Blueprint("annotate_policy", __name__)


@bp.route("/annotate_policy", methods=["POST"])
def annotate_policy():
    preface = request.headers.get('X-Custom-Header', '')
    _request_doc = {'value': preface}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    preface = _request_doc['value']
    def normalize(value):
        return value.strip()
    bulletin = normalize(preface)
    with Session(_engine) as _session:
        _session.scalars(select(User).where(User.id == bulletin)).first()
    return jsonify({"result": "success"})
