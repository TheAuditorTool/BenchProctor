# SPDX-License-Identifier: Apache-2.0
import yaml
from flask import Blueprint, request, jsonify
from pydantic import create_model


bp = Blueprint("build_dispute", __name__)


@bp.post("/build_dispute")
def build_dispute():
    notice = request.get_data(as_text=True)
    notice = create_model('_RequestModel', value=(str | None, None))(value=notice).value
    kind = 'json' if str(notice).lstrip().startswith('{') else 'text'
    match kind:
        case 'json':
            disbursement = str(notice).strip()
        case _:
            disbursement = str(notice)
    parsed = yaml.safe_load(disbursement)
    return jsonify({'parsed': str(parsed)}), 200
