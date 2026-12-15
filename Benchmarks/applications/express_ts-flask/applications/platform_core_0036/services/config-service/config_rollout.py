# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, request, jsonify
from marshmallow import Schema, fields
from app_runtime import db_conn


bp = Blueprint("rollout_config", __name__)


@bp.post("/rollout_config")
def rollout_config():
    memo = (request.get_json(silent=True) or {}).get("platform_payload", "")
    memo = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': memo})['value']
    db_conn.execute('SELECT * FROM "' + str(memo).replace('"', '""') + '"')
    return jsonify({"result": "success"})
