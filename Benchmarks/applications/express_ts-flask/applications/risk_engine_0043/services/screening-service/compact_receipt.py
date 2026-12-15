# SPDX-License-Identifier: Apache-2.0
import os
from flask import Blueprint, request, jsonify
from pydantic import create_model


bp = Blueprint("compact_receipt", __name__)


def compact_receipt():
    notice = request.form.get('multipart_field', '')
    notice = create_model('_RequestModel', value=(str | None, None))(value=notice).value
    def normalize(value):
        return value.strip()
    verdict = normalize(notice)
    os.replace('/var/app/uploads/incoming.tmp', '/var/app/data/' + str(verdict))
    return jsonify({"result": "success"})


bp.add_url_rule("/compact_receipt", view_func=compact_receipt, methods=["POST"])
