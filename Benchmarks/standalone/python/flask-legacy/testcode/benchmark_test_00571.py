# SPDX-License-Identifier: Apache-2.0
import hashlib
import hmac
import os
from flask import Blueprint, request, jsonify
from pydantic import create_model


bp = Blueprint("pause_teams", __name__)


@bp.post("/teams/pause")
def pause_teams():
    referer_value = request.headers.get('Referer', '')
    referer_value = create_model('_RequestModel', value=(str | None, None))(value=referer_value).value
    data = ','.join(map(str.strip, str(referer_value).split(',')))
    digest = hmac.new(os.environ['DIGEST_KEY'].encode(), str(data).encode(), hashlib.sha256).hexdigest()
    return jsonify({'digest': str(digest)}), 200
