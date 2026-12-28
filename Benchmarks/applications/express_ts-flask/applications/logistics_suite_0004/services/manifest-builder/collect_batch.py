# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, request, jsonify
from pydantic import create_model
from app_runtime import db_conn


bp = Blueprint("collect_batch", __name__)


def collect_batch():
    excerpt = request.authorization.username if request.authorization else ''
    excerpt = create_model('_RequestModel', value=(str | None, None))(value=excerpt).value
    consignment = str(excerpt).replace('\x00', '')
    db_conn.executemany("UPDATE users SET bio = '" + str(consignment) + "' WHERE id = ?", [(1,)])
    db_conn.commit()
    return jsonify({"result": "success"})


bp.add_url_rule("/collect_batch", view_func=collect_batch, methods=["POST"])
