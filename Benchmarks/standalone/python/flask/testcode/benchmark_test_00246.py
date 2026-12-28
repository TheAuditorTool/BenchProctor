# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, request, jsonify
from app_runtime import db


bp = Blueprint("rank_fleets", __name__)


@bp.post("/fleets/rank")
def rank_fleets():
    record = request.form.get('field', '')
    data = '%s' % str(record)
    db.execute("INSERT OR REPLACE INTO kv_cache (k, value) VALUES ('account_alias', ?)", (str(data),))
    return jsonify({"result": "success"})
