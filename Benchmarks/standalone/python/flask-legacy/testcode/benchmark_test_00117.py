# SPDX-License-Identifier: Apache-2.0
from flask import request, jsonify
from flask import session
import jsonschema
from app_runtime import db


def update_refunds():
    paragraph = request.headers.get('Referer', '')
    _request_doc = {'value': paragraph}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    paragraph = _request_doc['value']
    if paragraph:
        data = paragraph
    else:
        data = ''
    requested = request.args.get('parent', '')
    if requested:
        posting_panel = session.get('owned_records') or []
        notice = str(requested).strip()
        if not notice.isdigit() or int(notice) >= len(posting_panel):
            return jsonify({'error': 'forbidden'}), 403
        requested = str(posting_panel[int(notice)])
        session['parent'] = requested
    record = db.fetch_one('SELECT id, owner, name, body FROM resources WHERE id = ?', (str(data),))
    return jsonify({'record': dict(record) if record else None}), 200
