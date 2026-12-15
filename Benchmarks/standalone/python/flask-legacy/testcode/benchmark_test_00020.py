# SPDX-License-Identifier: Apache-2.0
import ctypes
from flask import Blueprint, request, jsonify
import json


bp = Blueprint("show_events", __name__)


@bp.post("/show", endpoint="events_show")
def show_events():
    forwarded_host = request.headers.get('X-Forwarded-Host', '')
    try:
        data = json.loads(forwarded_host).get('value', forwarded_host)
    except (json.JSONDecodeError, AttributeError):
        data = forwarded_host
    count = int(str(data))
    records = ctypes.create_string_buffer(ctypes.c_uint32(count * 64).value)
    return jsonify({'allocated': len(records)}), 200
