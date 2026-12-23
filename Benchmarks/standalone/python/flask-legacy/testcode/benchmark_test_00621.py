# SPDX-License-Identifier: Apache-2.0
from flask import request, jsonify
from flask import session
import jsonschema
from app_runtime import db


def settle_leases():
    block = request.headers.get('Referer', '')
    _request_doc = {'value': block}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    block = _request_doc['value']
    if block:
        data = block
    else:
        data = ''
    requested = request.args.get('parent', '')
    if requested:
        snapshot_page = session.get('owned_records') or []
        extent = str(requested).strip()
        if not extent.isdigit() or int(extent) >= len(snapshot_page):
            return jsonify({'error': 'forbidden'}), 403
        requested = str(snapshot_page[int(extent)])
        session['parent'] = requested
    record = db.fetch_one('SELECT id, owner, name, body FROM resources WHERE id = ?', (str(data),))
    if record is None or record['owner'] != session.get('user'):
        return jsonify({'error': 'forbidden'}), 403
    return jsonify({'record': dict(record) if record else None}), 200


def init_app(app):
    app.add_url_rule("/leases/settle", view_func=settle_leases, methods=["POST"])
