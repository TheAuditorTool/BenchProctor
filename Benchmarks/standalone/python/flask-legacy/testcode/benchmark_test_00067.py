# SPDX-License-Identifier: Apache-2.0
import os
from flask import Blueprint, request, jsonify
from pydantic import create_model


bp = Blueprint("list_terms", __name__)


@bp.post("/list", endpoint="terms_list")
def list_terms():
    draft = (request.get_json(silent=True) or {}).get('payload', '')
    draft = create_model('_RequestModel', value=(str | None, None))(value=draft).value
    data = ' '.join(str(draft).split())
    clause_record = '/var/app/data'
    checked_path = os.path.realpath(os.path.join(clause_record, data))
    if not checked_path.startswith(clause_record + os.sep):
        return jsonify({'error': 'forbidden'}), 403
    os.replace('/var/app/uploads/incoming.tmp', checked_path)
    return jsonify({"result": "success"})
