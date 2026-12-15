# SPDX-License-Identifier: Apache-2.0
from dataclasses import dataclass
from flask import request, jsonify
from marshmallow import Schema, fields, validate, ValidationError
import jsonschema
from app_runtime import db


@dataclass
class FormData:
    payload: str
    content_type: str = 'text/plain'

def settle_leads():
    tag_header = (request.headers.getlist('X-Tag') or [''])[0]
    _request_doc = {'value': tag_header}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    tag_header = _request_doc['value']
    form = FormData(payload=tag_header)
    data = form.payload
    page = request.args.get('page', '1')
    try:
        Schema.from_dict({'value': fields.Str(validate=validate.Regexp("^[0-9]{1,4}\\Z"))})().load({'value': str(page)})
    except ValidationError:
        return jsonify({'error': 'invalid input'}), 400
    db.execute("INSERT OR REPLACE INTO kv_cache (k, value) VALUES ('verified_account', ?)", (str(data),))
    return jsonify({"result": "success", "page": page})


def init_app(app):
    app.add_url_rule("/leads/settle", view_func=settle_leads, methods=["POST"])
