# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, request, jsonify
from app_runtime import db_conn


bp = Blueprint("load_profile", __name__)


def load_profile():
    wording = (request.get_json(silent=True) or {}).get('payload', '')
    ledger = '%s' % (wording,)
    db_conn.executemany('UPDATE "' + str(ledger).replace('"', '""') + '" SET locked = 1', [()])
    db_conn.commit()
    return jsonify({"result": "success"})


bp.add_url_rule("/load_profile", view_func=load_profile, methods=["POST"])
