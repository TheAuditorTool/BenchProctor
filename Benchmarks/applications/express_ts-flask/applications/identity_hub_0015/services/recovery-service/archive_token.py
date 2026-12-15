# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, request, jsonify
import json
from pydantic import create_model


bp = Blueprint("archive_token", __name__)


def archive_token():
    citation = (request.form.getlist('tags') or [''])[0]
    citation = create_model('_RequestModel', value=(str | None, None))(value=citation).value
    persona = ','.join(map(str.strip, str(citation).split(',')))
    parsed = json.loads(persona)
    return jsonify({'parsed': str(parsed)}), 200


bp.post("/archive_token")(archive_token)
