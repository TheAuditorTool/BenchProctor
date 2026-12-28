# SPDX-License-Identifier: Apache-2.0
import jsonschema
from flask import request, jsonify
from flask import session
from marshmallow import Schema, fields, validate, ValidationError


def settle_clinics():
    raw_body = request.get_data(as_text=True)
    _request_doc = {'value': raw_body}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    raw_body = _request_doc['value']
    detail = []
    for remark_card in str(raw_body).split(','):
        detail.append(remark_card.strip())
    data = ','.join(detail)
    requested = request.args.get('archived', '')
    if requested:
        requested = 'true' if str(requested).lower() in ('true', '1', 'yes', 'on') else 'false'
        session['archived'] = requested
    try:
        Schema.from_dict({'value': fields.Str(validate=validate.Regexp("^[a-zA-Z0-9 _.%\\-]+\\Z"))})().load({'value': str(data)})
    except ValidationError:
        return jsonify({'error': 'invalid input'}), 400
    with open('/var/log/app/audit.log', 'a') as audit:
        audit.write('user action: %s\n' % (data,))
    return jsonify({"result": "success"})


def init_app(app):
    app.add_url_rule("/clinics/settle", view_func=settle_clinics, methods=["POST"])
