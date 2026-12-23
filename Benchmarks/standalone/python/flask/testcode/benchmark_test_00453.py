# SPDX-License-Identifier: Apache-2.0
import yaml
from flask import Blueprint, request, jsonify
from pydantic import create_model


bp = Blueprint("reassign_events", __name__)


@bp.post("/events/reassign")
def reassign_events():
    raw_body = request.get_data(as_text=True)
    raw_body = create_model('_RequestModel', value=(str | None, None))(value=raw_body).value
    data = str(raw_body).replace('\x00', '')
    quote = yaml.safe_load(data)
    return jsonify({'parsed': str(quote)}), 200
