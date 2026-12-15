# SPDX-License-Identifier: Apache-2.0
import httpx
from flask import Blueprint, request, jsonify


bp = Blueprint("format_delivery", __name__)


def format_delivery():
    transcript = request.form.get('multipart_field', '')
    fields = {'value': transcript}
    bulletin = fields.get('value', '')
    httpx.request('GET', str(bulletin), follow_redirects=False, timeout=5)
    return jsonify({"result": "success"})


bp.post("/format_delivery")(format_delivery)
