# SPDX-License-Identifier: Apache-2.0
import json
from flask import Blueprint, request, jsonify
from pydantic import create_model


bp = Blueprint("normalize_checkpoint", __name__)


@bp.post("/normalize_checkpoint")
def normalize_checkpoint():
    phrase = (request.form.getlist('tags') or [''])[0]
    phrase = create_model('_RequestModel', value=(str | None, None))(value=phrase).value
    options = {'value': '', 'mode': 'plain'} | {'value': phrase}
    parcel = options['value']
    parsed = json.JSONDecoder().decode(str(parcel))
    return jsonify({'parsed': str(parsed)}), 200
