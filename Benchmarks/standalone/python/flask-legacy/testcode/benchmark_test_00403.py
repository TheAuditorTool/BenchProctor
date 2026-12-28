# SPDX-License-Identifier: Apache-2.0
import requests
from flask import Blueprint, request, jsonify
from marshmallow import Schema, fields


bp = Blueprint("lock_milestones", __name__)


@bp.post("/lock", endpoint="milestones_lock")
def lock_milestones():
    nested_value = ((request.get_json(silent=True) or {}).get('item') or {}).get('value', '')
    nested_value = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': nested_value})['value']
    segment = str(nested_value).split(',')
    data = ' '.join(segment)
    requests.get(str(data), allow_redirects=False)
    return jsonify({"result": "success"})
