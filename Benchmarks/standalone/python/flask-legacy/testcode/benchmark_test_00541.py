# SPDX-License-Identifier: Apache-2.0
import io
from flask import Blueprint, request, jsonify
import defusedxml.ElementTree
from pydantic import create_model


bp = Blueprint("reserve_balances", __name__)


@bp.post("/balances/reserve")
def reserve_balances():
    json_value = (request.get_json(silent=True) or {}).get('payload', '')
    json_value = create_model('_RequestModel', value=(str | None, None))(value=json_value).value
    data = str(json_value)[:1048576]
    doc = defusedxml.ElementTree.parse(io.BytesIO(str(data).encode()))
    return jsonify({'root': doc.getroot().tag}), 200
