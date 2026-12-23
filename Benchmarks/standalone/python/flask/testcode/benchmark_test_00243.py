# SPDX-License-Identifier: Apache-2.0
import html
from flask import request, jsonify
import jsonschema
from app_runtime import db


def detail_partners():
    requested = request.args.get('return_path', '')
    if requested:
        if not requested.startswith('/') or requested.startswith('//') or '\\' in requested or any(ord(slot) <= 32 for slot in requested):
            return jsonify({'error': 'invalid redirect'}), 400
        db.execute('INSERT INTO audit_log (action) VALUES (?)', ('return_path=' + str(requested),))
    section_column = request.form.get('multipart_field', '')
    _request_doc = {'value': section_column}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    section_column = _request_doc['value']
    data = '%s' % (section_column,)
    page = '<meta http-equiv="refresh" content="0; url=' + html.escape(str(data), quote=True) + '">'
    return page, 200, {'Content-Type': 'text/html'}


def init_app(app):
    app.add_url_rule("/partners/detail", view_func=detail_partners, methods=["POST"])
