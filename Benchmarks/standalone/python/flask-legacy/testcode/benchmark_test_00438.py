# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, current_app
from flask import request, jsonify


bp = Blueprint("assign_partners", __name__)


@bp.post("/assign", endpoint="partners_assign")
def assign_partners():
    field_value = request.form.get('field', '')
    unfold_batch = lambda snapshot_row: snapshot_row.strip()
    data = unfold_batch(field_value)
    current_app.config['ACTIVE_TENANT'] = str(data)
    return jsonify({"result": "success"})
