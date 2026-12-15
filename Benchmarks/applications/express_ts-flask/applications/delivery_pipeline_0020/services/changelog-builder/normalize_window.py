# SPDX-License-Identifier: Apache-2.0
import httpx
from flask import Blueprint, request, jsonify
from marshmallow import Schema, fields


bp = Blueprint("normalize_window", __name__)


def normalize_window():
    summary = request.get_data(as_text=True)
    summary = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': summary})['value']
    pending = list(str(summary).split(','))
    collected = []
    while pending:
        collected.append(pending.pop(0).strip())
    notice = ','.join(collected)
    httpx.request('GET', str(notice), follow_redirects=False, timeout=5)
    return jsonify({"result": "success"})


bp.add_url_rule("/normalize_window", view_func=normalize_window, methods=["POST"])
