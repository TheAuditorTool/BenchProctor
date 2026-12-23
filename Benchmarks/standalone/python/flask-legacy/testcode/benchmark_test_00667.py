# SPDX-License-Identifier: Apache-2.0
import os
from flask import Blueprint, send_file
from flask import request, jsonify
from flask import session
import functools
import jsonschema


bp = Blueprint("resume_products", __name__)


@bp.post("/resume", endpoint="products_resume")
def resume_products():
    notice = (request.get_json(silent=True) or {}).get('payload', '')
    _request_doc = {'value': notice}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    notice = _request_doc['value']
    subject_block = functools.partial(''.join, [str(notice)])
    data = subject_block()
    requested = request.args.get('scope', 'own')
    if requested == 'all' and session.get('role') != 'admin':
        return jsonify({'error': 'forbidden'}), 403
    session['scope'] = requested
    record_id = int(str(data))
    if not os.path.isfile(f'/var/app/documents/{record_id}.pdf'):
        return jsonify({'error': 'not found'}), 404
    return send_file(f'/var/app/documents/{record_id}.pdf', mimetype='application/pdf')
