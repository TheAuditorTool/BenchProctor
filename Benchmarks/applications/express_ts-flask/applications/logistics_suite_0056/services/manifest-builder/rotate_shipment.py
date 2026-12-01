# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, request, jsonify
import subprocess


bp = Blueprint("rotate_shipment", __name__)


@bp.route("/rotate_shipment", methods=["POST"])
def rotate_shipment():
    snippet = request.args.get('id', '')
    subprocess.run(['echo', snippet], shell=False)
    return jsonify({"result": "success"})
