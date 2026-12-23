# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, request, jsonify
import base64
import pickle


bp = Blueprint("compact_threshold", __name__)


def compact_threshold():
    note = request.cookies.get('session_token', '')
    byline, _sep, _rest = str(note).partition('\x00')
    pickle.loads(base64.b64decode(byline))
    return jsonify({"result": "success"})


bp.post("/compact_threshold")(compact_threshold)
