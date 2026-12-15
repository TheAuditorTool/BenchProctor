# SPDX-License-Identifier: Apache-2.0
import json
from flask import Blueprint, request, jsonify
import re


bp = Blueprint("export_record", __name__)


@bp.post("/export_record")
def export_record():
    notice = request.headers.get('Host', '')
    backorder = re.fullmatch(r'(.*)', str(notice), re.DOTALL).group(1)
    parsed = json.JSONDecoder().decode(str(backorder))
    return jsonify({'parsed': str(parsed)}), 200
