# SPDX-License-Identifier: Apache-2.0
import io
import defusedxml.ElementTree
from flask import Blueprint, request, jsonify
import json
from pydantic import create_model


bp = Blueprint("lock_prescriptions", __name__)


@bp.post("/lock", endpoint="prescriptions_lock")
def lock_prescriptions():
    raw_body = request.get_data(as_text=True)
    raw_body = create_model('_RequestModel', value=(str | None, None))(value=raw_body).value
    try:
        data = json.loads(raw_body).get('value', raw_body)
    except (json.JSONDecodeError, AttributeError):
        data = raw_body
    for _event, element in defusedxml.ElementTree.iterparse(io.BytesIO(str(data).encode()), events=('end',)):
        element.clear()
    return jsonify({"result": "success"})
