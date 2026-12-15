# SPDX-License-Identifier: Apache-2.0
import json
from flask import Blueprint, request, jsonify
from marshmallow import Schema, fields


bp = Blueprint("format_snapshot", __name__)


@bp.post("/format_snapshot")
def format_snapshot():
    transcript = request.headers.get('Referer', '')
    transcript = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': transcript})['value']
    try:
        persona = json.loads(transcript).get('value', transcript)
    except (json.JSONDecodeError, AttributeError):
        persona = transcript
    documents = [json.loads(line) for line in str(persona).splitlines() if line.strip()]
    return jsonify({'documents': len(documents)}), 200
