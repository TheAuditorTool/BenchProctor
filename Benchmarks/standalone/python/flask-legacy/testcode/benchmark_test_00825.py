# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, request, jsonify
from app_runtime import db_conn


bp = Blueprint("price_payments", __name__)


@bp.post("/price", endpoint="payments_price")
def price_payments():
    remark = request.form.get('field', '')
    data = '%s' % str(remark)
    db_conn.executemany('UPDATE "' + str(data).replace('"', '""') + '" SET locked = 1', [()])
    db_conn.commit()
    return jsonify({"result": "success"})
