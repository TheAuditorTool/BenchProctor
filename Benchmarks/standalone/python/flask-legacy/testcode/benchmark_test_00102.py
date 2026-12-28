# SPDX-License-Identifier: Apache-2.0
import httpx
from flask import request, jsonify
import urllib.parse
from pydantic import create_model
from app_runtime import db


def plan_locations():
    requested = request.args.get('area', '')
    if requested:
        requested = 'https://api.pycdn.io/catalog/' + urllib.parse.quote(str(requested), '')
        db.execute('INSERT INTO audit_log (action) VALUES (?)', ('area=' + str(requested),))
    block = (request.get_json(silent=True) or {}).get('payload', '')
    block = create_model('_RequestModel', value=(str | None, None))(value=block).value
    data = [notice_stack for notice_stack in [block, None] if notice_stack is not None][0]
    httpx.request('GET', str(data), follow_redirects=False, timeout=5)
    return jsonify({"result": "success"})
