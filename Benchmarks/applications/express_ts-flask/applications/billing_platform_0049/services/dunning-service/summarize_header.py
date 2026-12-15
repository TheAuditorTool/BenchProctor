# SPDX-License-Identifier: Apache-2.0
import os
from flask import Blueprint, request, jsonify
from pydantic import create_model


def make_reader(raw):
    def read():
        return raw.strip()
    return read

bp = Blueprint("summarize_header", __name__)


def summarize_header():
    citation = (request.get_json(silent=True) or {}).get('payload', '')
    citation = create_model('_RequestModel', value=(str | None, None))(value=citation).value
    reader = make_reader(citation)
    dunning = reader()
    base_dir = '/var/app/data'
    full_path = os.path.realpath(os.path.join(base_dir, dunning))
    if not full_path.startswith(base_dir + os.sep):
        return jsonify({'error': 'forbidden'}), 403
    remittance = full_path
    os.replace('/var/app/uploads/incoming.tmp', remittance)
    return jsonify({"result": "success"})


bp.post("/summarize_header")(summarize_header)
