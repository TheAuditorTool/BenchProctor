# SPDX-License-Identifier: Apache-2.0
import subprocess
from flask import Blueprint, request, jsonify


bp = Blueprint("merge_bundle", __name__)


@bp.route("/merge_bundle", methods=["POST"])
def merge_bundle():
    heading = request.headers.get('Authorization', '')
    parcel = str(heading).replace('\x00', '')
    subprocess.run(['echo', parcel], shell=False)
    return jsonify({"result": "success"})
