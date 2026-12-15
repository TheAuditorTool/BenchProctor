# SPDX-License-Identifier: Apache-2.0
import json
from flask import Blueprint, request, jsonify
from marshmallow import Schema, fields


bp = Blueprint("compact_summary", __name__)


@bp.route("/compact_summary", methods=["POST"])
def compact_summary():
    phrase = request.headers.get('Referer', '')
    phrase = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': phrase})['value']
    strip_value = lambda v: v.strip()
    backorder = strip_value(phrase)
    documents = [json.loads(line) for line in str(backorder).splitlines() if line.strip()]
    return jsonify({'documents': len(documents)}), 200
