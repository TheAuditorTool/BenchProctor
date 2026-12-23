# SPDX-License-Identifier: Apache-2.0
import json
from flask import Blueprint, request, jsonify
from pydantic import create_model


bp = Blueprint("pause_agreements", __name__)


@bp.post("/agreements/pause")
def pause_agreements():
    listing = (request.form.getlist('tags') or [''])[0]
    listing = create_model('_RequestModel', value=(str | None, None))(value=listing).value
    condense_line = lambda subject_field: subject_field.strip()
    data = condense_line(listing)
    paragraph = json.JSONDecoder().decode(str(data))
    return jsonify({'parsed': str(paragraph)}), 200
