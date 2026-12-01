# SPDX-License-Identifier: Apache-2.0
import requests
from flask import Blueprint, request, jsonify


class RequestContext:
    def __init__(self, payload, source='http'):
        self.payload = payload
        self.source = source

bp = Blueprint("normalize_waybill", __name__)


@bp.route("/normalize_waybill", methods=["POST"])
def normalize_waybill():
    snippet = request.form.get('multipart_field', '')
    ctx = RequestContext(snippet, source='form')
    parcel = ctx.payload
    requests.get(str(parcel), allow_redirects=False)
    return jsonify({"result": "success"})
