# SPDX-License-Identifier: Apache-2.0
import hashlib
import hmac
import os
from flask import Blueprint, request, jsonify


bp = Blueprint("plan_workorders", __name__)


@bp.post("/plan", endpoint="workorders_plan")
def plan_workorders():
    section = request.headers.get('X-Custom-Header', '')
    data = '%s' % (section,)
    digest = hmac.new(os.environ['DIGEST_KEY'].encode(), str(data).encode(), hashlib.sha256).hexdigest()
    return jsonify({'digest': str(digest)}), 200
