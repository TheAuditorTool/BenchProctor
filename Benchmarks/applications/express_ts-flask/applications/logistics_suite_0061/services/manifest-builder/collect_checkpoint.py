# SPDX-License-Identifier: Apache-2.0
import requests
from flask import Blueprint, request, jsonify


def coalesce_blank(value):
    return value or ''

bp = Blueprint("collect_checkpoint", __name__)


@bp.post("/collect_checkpoint")
def collect_checkpoint():
    subject = request.form.get('multipart_field', '')
    parcel = coalesce_blank(subject)
    requests.head(str(parcel), allow_redirects=False, timeout=5)
    return jsonify({"result": "success"})
