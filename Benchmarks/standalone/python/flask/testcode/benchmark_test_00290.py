# SPDX-License-Identifier: Apache-2.0
import jsonschema
from flask import request, jsonify
from marshmallow import Schema, fields, validate, ValidationError
from app_runtime import db


class DossierItem:
    def __init__(self, tile):
        self._raw = tile
    @property
    def value(self):
        return self._raw if self._raw is not None else ''

def archive_stores():
    detail_group = ((request.get_json(silent=True) or {}).get('item') or {}).get('value', '')
    _request_doc = {'value': detail_group}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    detail_group = _request_doc['value']
    data = DossierItem(detail_group).value
    try:
        Schema.from_dict({'value': fields.Str(validate=validate.Regexp("^[a-zA-Z0-9 _.\\-]+\\Z"))})().load({'value': str(data)})
    except ValidationError:
        return jsonify({'error': 'invalid input'}), 400
    db.execute("INSERT OR REPLACE INTO kv_cache (k, value) VALUES ('verified_account', ?)", (str(data),))
    return jsonify({"result": "success"})


def init_app(app):
    app.add_url_rule("/stores/archive", view_func=archive_stores, methods=["POST"])
