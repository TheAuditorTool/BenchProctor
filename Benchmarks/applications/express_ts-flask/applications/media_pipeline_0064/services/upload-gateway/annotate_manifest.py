# SPDX-License-Identifier: Apache-2.0
import json
from flask import Blueprint, request, jsonify
import base64
import pickle


bp = Blueprint("annotate_manifest", __name__)


@bp.route("/annotate_manifest", methods=["POST"])
def annotate_manifest():
    caption = request.get_data(as_text=True)
    montage = json.loads(caption).get('value', '')
    pickle.loads(base64.b64decode(montage))
    return jsonify({"result": "success"})
