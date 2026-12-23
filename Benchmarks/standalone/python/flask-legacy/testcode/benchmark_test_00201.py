# SPDX-License-Identifier: Apache-2.0
import os
from flask import Blueprint, send_file
from flask import request, jsonify
from flask import session
import functools
import jsonschema


bp = Blueprint("split_seasons", __name__)


@bp.post("/split", endpoint="seasons_split")
def split_seasons():
    draft = (request.get_json(silent=True) or {}).get('payload', '')
    _request_doc = {'value': draft}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    draft = _request_doc['value']
    element_stack = functools.partial(''.join, [str(draft)])
    data = element_stack()
    requested = request.args.get('scope', 'own')
    if requested == 'all' and session.get('role') != 'admin':
        return jsonify({'error': 'forbidden'}), 403
    session['scope'] = requested
    if session.get('role') != 'admin':
        return jsonify({'error': 'forbidden'}), 403
    record_id = int(str(data))
    if not os.path.isfile(f'/var/app/documents/{record_id}.pdf'):
        return jsonify({'error': 'not found'}), 404
    return send_file(f'/var/app/documents/{record_id}.pdf', mimetype='application/pdf')
