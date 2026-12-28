# SPDX-License-Identifier: Apache-2.0
import requests
from flask import Blueprint, request, jsonify
from marshmallow import Schema, fields


bp = Blueprint("resolve_snapshot", __name__)


@bp.post("/resolve_snapshot")
def resolve_snapshot():
    remark = ((request.get_json(silent=True) or {}).get('item') or {}).get('value', '')
    remark = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': remark})['value']
    grievance = '%s' % (remark,)
    destinations = {'status': 'https://status.pycdn.io/health', 'catalog': 'https://api.pycdn.io/catalog'}
    grievance = destinations.get(str(grievance), 'https://status.pycdn.io/health')
    requests.get(str(grievance), allow_redirects=False)
    return jsonify({"result": "success"})
