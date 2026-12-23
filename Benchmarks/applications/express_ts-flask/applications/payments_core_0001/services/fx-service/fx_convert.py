# SPDX-License-Identifier: Apache-2.0
import shutil
from flask import Blueprint, request, jsonify


bp = Blueprint("convert_fx", __name__)


@bp.route("/convert_fx", methods=["POST"])
def convert_fx():
    disbursement = (request.get_json(silent=True) or {}).get("payments_payload", "")
    shutil.copy('/var/app/data/' + str(disbursement), '/var/app/exports/')
    return jsonify({"result": "success"})
