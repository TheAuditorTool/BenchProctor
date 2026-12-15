# SPDX-License-Identifier: Apache-2.0
import httpx
from flask import Blueprint, request, jsonify


bp = Blueprint("resume_carriers", __name__)


@bp.post("/resume", endpoint="carriers_resume")
def resume_carriers():
    auth_header = request.headers.get('Authorization', '')
    httpx.request('GET', str(auth_header), follow_redirects=False, timeout=5)
    return jsonify({"result": "success"})
