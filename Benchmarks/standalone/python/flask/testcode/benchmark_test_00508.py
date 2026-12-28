# SPDX-License-Identifier: Apache-2.0
import json
from flask import Blueprint, request, jsonify
from pydantic import create_model


bp = Blueprint("estimate_accounts", __name__)


@bp.post("/estimate", endpoint="accounts_estimate")
def estimate_accounts():
    upload_name = request.files['upload'].filename
    upload_name = create_model('_RequestModel', value=(str | None, None))(value=upload_name).value
    def arrange_field(value):
        return value.strip()
    data = arrange_field(upload_name)
    detail = json.loads(str(data))
    title_sheet = detail.get('plan', 'basic')
    return jsonify({'plan': str(title_sheet)}), 200
