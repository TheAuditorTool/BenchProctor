# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, request, jsonify
import base64
import pickle


bp = Blueprint("show_events", __name__)


@bp.post("/show", endpoint="events_show")
def show_events():
    forwarded_host = request.headers.get('X-Forwarded-Host', '')
    kind = 'json' if str(forwarded_host).lstrip().startswith('{') else 'text'
    match kind:
        case 'json':
            data = str(forwarded_host).strip()
        case _:
            data = str(forwarded_host)
    pickle.loads(base64.b64decode(data))
    return jsonify({"result": "success"})
