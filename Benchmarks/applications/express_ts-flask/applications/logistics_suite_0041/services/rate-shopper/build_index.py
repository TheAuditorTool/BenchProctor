# SPDX-License-Identifier: Apache-2.0
import yaml
from flask import Blueprint, request, jsonify


bp = Blueprint("build_index", __name__)


@bp.route("/build_index", methods=["POST"])
def build_index():
    passage = request.headers.get('Origin', '')
    if passage:
        parcel = passage
    else:
        parcel = ''
    yaml.load(parcel, Loader=yaml.UnsafeLoader)
    return jsonify({"result": "success"})
