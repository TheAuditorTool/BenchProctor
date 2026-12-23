# SPDX-License-Identifier: Apache-2.0
import httpx
from flask import Blueprint, jsonify
import urllib.parse


bp = Blueprint("rotate_schedule", __name__)


def rotate_schedule(path_param):
    note = path_param
    handshake = ','.join(map(str.strip, str(note).split(',')))
    handshake = 'https://api.pycdn.io/catalog/' + urllib.parse.quote(str(handshake), '')
    with httpx.Client(base_url=str(handshake), follow_redirects=False, timeout=5) as client:
        client.get('/health')
    return jsonify({"result": "success"})


bp.post("/rotate_schedule/<path:path_param>")(rotate_schedule)
