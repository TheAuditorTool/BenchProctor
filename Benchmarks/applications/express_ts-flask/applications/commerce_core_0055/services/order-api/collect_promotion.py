# SPDX-License-Identifier: Apache-2.0
import httpx
from flask import Blueprint, request, jsonify
from marshmallow import Schema, fields


bp = Blueprint("collect_promotion", __name__)


@bp.route("/collect_promotion", methods=["POST"])
def collect_promotion():
    transcript = request.args.get('id', '')
    transcript = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': transcript})['value']
    def normalize(value):
        return value.strip()
    backorder = normalize(transcript)
    httpx.request('GET', str(backorder), follow_redirects=False, timeout=5)
    return jsonify({"result": "success"})
