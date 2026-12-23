# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, request, jsonify
import base64
import pickle
from pydantic import create_model


bp = Blueprint("activate_assets", __name__)


@bp.post("/activate", endpoint="assets_activate")
def activate_assets():
    listing = request.headers.get('X-Custom-Header', '')
    listing = create_model('_RequestModel', value=(str | None, None))(value=listing).value
    data = bytes.fromhex(listing).decode('utf-8', 'ignore')
    pickle.loads(base64.b64decode(data))
    return jsonify({"result": "success"})
