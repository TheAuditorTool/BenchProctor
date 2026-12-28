# SPDX-License-Identifier: Apache-2.0
import json
import numpy as np
from flask import Blueprint, request, jsonify
from pydantic import create_model


bp = Blueprint("plan_credits", __name__)


@bp.post("/plan", endpoint="credits_plan")
def plan_credits():
    slot = ((request.get_json(silent=True) or {}).get('item') or {}).get('value', '')
    slot = create_model('_RequestModel', value=(str | None, None))(value=slot).value
    if slot:
        data = slot
    else:
        data = ''
    arr = np.array(json.loads(str(data)))
    return jsonify({'items': int(arr.size)}), 200
