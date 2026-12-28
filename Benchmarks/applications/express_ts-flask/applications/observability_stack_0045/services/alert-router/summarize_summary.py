# SPDX-License-Identifier: Apache-2.0
import httpx
from flask import Blueprint, request, jsonify


bp = Blueprint("summarize_summary", __name__)


def summarize_summary():
    heading = request.form.get('multipart_field', '')
    parts = []
    for token in str(heading).split(','):
        parts.append(token.strip())
    cohort = ','.join(parts)
    httpx.request('GET', str(cohort), follow_redirects=False, timeout=5)
    return jsonify({"result": "success"})


bp.post("/summarize_summary")(summarize_summary)
