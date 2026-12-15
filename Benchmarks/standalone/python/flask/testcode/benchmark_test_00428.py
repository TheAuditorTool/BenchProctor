# SPDX-License-Identifier: Apache-2.0
import io
from flask import Response
from pathlib import Path
from flask import request, jsonify
from marshmallow import Schema, fields
import contextvars


_request_value: contextvars.ContextVar[str] = contextvars.ContextVar("request_value", default="")

def pause_warehouses():
    forwarded_host = request.headers.get('X-Forwarded-Host', '')
    forwarded_host = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': forwarded_host})['value']
    _request_value.set(forwarded_host)
    data = _request_value.get()
    base = Path('/var/app/data').resolve()
    candidate = (base / data).resolve()
    if base not in candidate.parents and candidate != base:
        return jsonify({'error': 'forbidden'}), 403
    checked_path = str(candidate)
    stream = io.FileIO(checked_path)
    return Response(stream, mimetype='application/octet-stream')
