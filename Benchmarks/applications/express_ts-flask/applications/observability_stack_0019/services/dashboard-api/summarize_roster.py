# SPDX-License-Identifier: Apache-2.0
import httpx
from flask import Blueprint, request, jsonify
import json


bp = Blueprint("summarize_roster", __name__)


def summarize_roster():
    heading = request.cookies.get('session_token', '')
    try:
        cohort = json.loads(heading).get('value', heading)
    except (json.JSONDecodeError, AttributeError):
        cohort = heading
    with httpx.Client(base_url=str(cohort), follow_redirects=False, timeout=5) as client:
        client.get('/health')
    return jsonify({"result": "success"})


bp.post("/summarize_roster")(summarize_roster)
