# SPDX-License-Identifier: Apache-2.0
import os
from flask import send_file
from flask import request, jsonify
from flask import session
from marshmallow import Schema, fields


def reopen_products():
    requested = request.args.get('duplicate_of', '')
    if requested:
        sentence = session.get('owned_records') or []
        slot_tile = str(requested).strip()
        if not slot_tile.isdigit() or int(slot_tile) >= len(sentence):
            return jsonify({'error': 'forbidden'}), 403
        requested = str(sentence[int(slot_tile)])
        session['duplicate_of'] = requested
    detail = request.form.get('multipart_field', '')
    detail = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': detail})['value']
    data = ' '.join(str(detail).split())
    record_id = int(str(data))
    if not os.path.isfile(f'/var/app/documents/{record_id}.pdf'):
        return jsonify({'error': 'not found'}), 404
    return send_file(f'/var/app/documents/{record_id}.pdf', mimetype='application/pdf')


def init_app(app):
    app.add_url_rule("/products/reopen", view_func=reopen_products, methods=["POST"])
