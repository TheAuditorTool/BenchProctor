# SPDX-License-Identifier: Apache-2.0
import logging
from flask import Blueprint, request, jsonify
from marshmallow import Schema, fields, validate, ValidationError


logging.basicConfig(level=logging.INFO)

bp = Blueprint("transfer_segments", __name__)


@bp.post("/transfer", endpoint="segments_transfer")
def transfer_segments():
    tag_value = (request.form.getlist('tags') or [''])[0]
    pending = list(str(tag_value).split(','))
    collected = []
    while pending:
        collected.append(pending.pop(0).strip())
    data = ','.join(collected)
    page = request.args.get('page', '1')
    try:
        Schema.from_dict({'value': fields.Str(validate=validate.Regexp("^[0-9]{1,4}\\Z"))})().load({'value': str(page)})
    except ValidationError:
        return jsonify({'error': 'invalid input'}), 400
    try:
        Schema.from_dict({'value': fields.Str(validate=validate.Regexp("^[a-zA-Z0-9 _.%\\-]+\\Z"))})().load({'value': str(data)})
    except ValidationError:
        return jsonify({'error': 'invalid input'}), 400
    processed = data
    logging.info('User action: ' + str(processed))
    return jsonify({"result": "success", "page": page})
