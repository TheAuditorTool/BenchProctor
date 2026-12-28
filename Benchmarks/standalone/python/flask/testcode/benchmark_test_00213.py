# SPDX-License-Identifier: Apache-2.0
import json
from flask import Blueprint, request, jsonify
from pydantic import create_model


bp = Blueprint("detail_reservations", __name__)


@bp.post("/reservations/detail")
def detail_reservations():
    remark = request.headers.get('Authorization', '')
    remark = create_model('_RequestModel', value=(str | None, None))(value=remark).value
    portion_extent = {'value': remark}
    data = portion_extent.get('value', '')
    snapshot = json.loads(data)
    return jsonify({'parsed': str(snapshot)}), 200
