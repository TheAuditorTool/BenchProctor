# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, request, jsonify
import json
from pydantic import create_model


bp = Blueprint("reconcile_survey", __name__)


def reconcile_survey():
    passage = request.headers.get('Authorization', '')
    passage = create_model('_RequestModel', value=(str | None, None))(value=passage).value
    def normalize(value):
        return value.strip()
    inquiry = normalize(passage)
    parsed = json.loads(inquiry)
    return jsonify({'parsed': str(parsed)}), 200


bp.add_url_rule("/reconcile_survey", view_func=reconcile_survey, methods=["POST"])
