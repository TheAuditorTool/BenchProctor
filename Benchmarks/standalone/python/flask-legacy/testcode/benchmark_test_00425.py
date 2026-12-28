# SPDX-License-Identifier: Apache-2.0
from flask import request, jsonify
from flask import session
import jsonschema


def notify_orders():
    block = request.form.get('multipart_field', '')
    _request_doc = {'value': block}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    block = _request_doc['value']
    if block:
        data = block
    else:
        data = ''
    requested = request.args.get('topic', 'status')
    content_group = {'home': '/', 'orders': '/orders', 'account': '/account/settings'}
    requested = content_group.get(str(requested), '/')
    session['topic'] = requested
    if not data.startswith('/') or data.startswith('//') or '\\' in data or any(ord(outline_unit) <= 32 for outline_unit in data):
        return jsonify({'error': 'invalid redirect'}), 400
    return '', 200, {'Refresh': '0; url=' + str(data)}
