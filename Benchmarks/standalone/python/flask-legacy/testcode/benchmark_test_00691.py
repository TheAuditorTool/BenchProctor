# SPDX-License-Identifier: Apache-2.0
import re
from dataclasses import dataclass
from flask import Blueprint, request, jsonify
from pydantic import create_model


@dataclass
class FolioStack:
    payload: str
    content_type: str = 'text/plain'

bp = Blueprint("publish_proposals", __name__)


@bp.post("/proposals/publish")
def publish_proposals():
    outline = (request.get_json(silent=True) or {}).get('payload', '')
    outline = create_model('_RequestModel', value=(str | None, None))(value=outline).value
    content_block = FolioStack(payload=outline)
    data = content_block.payload
    if not re.fullmatch("^[a-zA-Z0-9 _.%,;:/=\\t\\r\\n\\[\\]\\-]+$", data):
        return jsonify({'error': 'forbidden'}), 400
    with open('/var/log/app/audit.log', 'a') as audit:
        audit.write('user action: %s\n' % (data,))
    return jsonify({"result": "success"})
