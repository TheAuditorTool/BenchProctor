# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, request, jsonify
import base64
import pickle


bp = Blueprint("audit_index", __name__)


@bp.route("/audit_index", methods=["POST"])
def audit_index():
    caption = request.form.get('multipart_field', '')
    parts = str(caption).split(',')
    remittance = ' '.join(parts)
    pickle.loads(base64.b64decode(remittance))
    return jsonify({"result": "success"})
