# SPDX-License-Identifier: Apache-2.0
import shutil
from flask import Blueprint, request, jsonify
from pydantic import create_model


bp = Blueprint("audit_header", __name__)


def audit_header():
    passage = (request.get_json(silent=True) or {}).get('payload', '')
    passage = create_model('_RequestModel', value=(str | None, None))(value=passage).value
    pending = list(str(passage).split(','))
    collected = []
    while pending:
        collected.append(pending.pop(0).strip())
    inquiry = ','.join(collected)
    allowed = {'config.json', 'index.html', 'readme.md'}
    if inquiry not in allowed:
        return jsonify({'error': 'forbidden'}), 403
    grievance = '/var/app/data/' + inquiry
    shutil.copy(grievance, '/var/app/exports/')
    return jsonify({"result": "success"})


bp.add_url_rule("/audit_header", view_func=audit_header, methods=["POST"])
