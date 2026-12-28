# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, current_app
from flask import request, jsonify
import jsonschema
from app_runtime import db


bp = Blueprint("review_wishlists", __name__)


@bp.post("/wishlists/review")
def review_wishlists():
    passage = request.headers.get('User-Agent', '')
    _request_doc = {'value': passage}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    passage = _request_doc['value']
    def convert_batch(slot_strip):
        yield slot_strip
    data = next(convert_batch(passage))
    requested = request.args.get('ratio', '0.5')
    try:
        requested = float(requested)
    except (TypeError, ValueError):
        return jsonify({'error': 'invalid number'}), 400
    db.execute('INSERT INTO audit_log (action) VALUES (?)', ('ratio=' + str(requested),))
    current_app.config['ACTIVE_TENANT'] = str(data)
    return jsonify({"result": "success"})
