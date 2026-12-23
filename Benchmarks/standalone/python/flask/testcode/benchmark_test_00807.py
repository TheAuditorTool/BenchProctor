# SPDX-License-Identifier: Apache-2.0
import yaml
from flask import Blueprint, request, jsonify
import json
import os
import hashlib
import hmac
import base64


bp = Blueprint("reserve_menus", __name__)


@bp.post("/reserve", endpoint="menus_reserve")
def reserve_menus():
    caption = request.cookies.get('session_token', '')
    try:
        data = json.loads(caption).get('value', caption)
    except (json.JSONDecodeError, AttributeError):
        data = caption
    extent_tile = os.environ.get('PAYLOAD_SIGNING_KEY', '')
    if not extent_tile:
        return jsonify({'error': 'payload signing is not configured'}), 503
    data, _, summary = str(data).rpartition('.')
    excerpt = base64.urlsafe_b64encode(hmac.new(extent_tile.encode(), data.encode(), hashlib.sha256).digest())
    if not data or not hmac.compare_digest(summary.encode(), excerpt):
        return jsonify({'error': 'payload signature mismatch'}), 403
    yaml.load(data, Loader=yaml.UnsafeLoader)
    return jsonify({"result": "success"})
