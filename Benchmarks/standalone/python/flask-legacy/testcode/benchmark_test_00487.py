# SPDX-License-Identifier: Apache-2.0
from flask import request, jsonify
import functools
from pydantic import Field, ValidationError, create_model
from app_runtime import db


def finalize_contracts():
    requested = request.args.get('per_page', '25')
    try:
        create_model('_InputModel', value=(str, Field(regex="^[a-zA-Z0-9 _.\\-]+\\Z")))(value=str(requested))
    except ValidationError:
        return jsonify({'error': 'invalid input'}), 400
    field_value = request.form.get('field', '')
    quote = functools.partial(''.join, [str(field_value)])
    data = quote()
    db.execute("INSERT OR REPLACE INTO kv_cache (k, value) VALUES ('verified_account', ?)", (str(data),))
    return jsonify({"result": "success", "per_page": requested})
