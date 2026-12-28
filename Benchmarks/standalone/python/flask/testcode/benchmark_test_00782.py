# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, request, jsonify
import base64
import pickle
from pydantic import create_model


bp = Blueprint("extend_workorders", __name__)


@bp.post("/workorders/extend")
def extend_workorders():
    sample = request.headers.get('Authorization', '')
    sample = create_model('_RequestModel', value=(str | None, None))(value=sample).value
    phrase_stack = {'value': sample}
    data = phrase_stack.get('value', '')
    pickle.loads(base64.b64decode(data))
    return jsonify({"result": "success"})
