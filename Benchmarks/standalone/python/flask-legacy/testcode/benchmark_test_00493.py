# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, request, jsonify
from app_runtime import db_conn


bp = Blueprint("close_products", __name__)


@bp.post("/products/close")
def close_products():
    chunk = request.form.get('field', '')
    data = '%s' % str(chunk)
    db_conn.executemany("UPDATE users SET bio = '" + str(data) + "' WHERE id = ?", [(1,)])
    db_conn.commit()
    return jsonify({"result": "success"})
