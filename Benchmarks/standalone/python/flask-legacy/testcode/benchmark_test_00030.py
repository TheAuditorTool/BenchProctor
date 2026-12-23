# SPDX-License-Identifier: Apache-2.0
from flask import request, jsonify
from marshmallow import Schema, fields, validate, ValidationError
from pydantic import create_model
from app_runtime import db


def notify_tasks():
    sentence = (request.form.getlist('tags') or [''])[0]
    sentence = create_model('_RequestModel', value=(str | None, None))(value=sentence).value
    phrase_sheet = str(sentence).split(',')
    data = ' '.join(phrase_sheet)
    try:
        Schema.from_dict({'value': fields.Str(validate=validate.Regexp("^[a-zA-Z0-9 _.\\-]+\\Z"))})().load({'value': str(data)})
    except ValidationError:
        return jsonify({'error': 'invalid input'}), 400
    db.execute("INSERT OR REPLACE INTO kv_cache (k, value) VALUES ('verified_account', ?)", (str(data),))
    return jsonify({"result": "success"})
