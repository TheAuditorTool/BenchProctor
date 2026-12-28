# SPDX-License-Identifier: Apache-2.0
import yaml
from flask import Blueprint, request, jsonify


bp = Blueprint("run_deploy", __name__)


def run_deploy():
    remark = (request.get_json(silent=True) or {}).get("delivery_payload", "")
    documents = [doc for doc in yaml.load_all(str(remark), Loader=yaml.UnsafeLoader)]
    return jsonify({'documents': len(documents)}), 200


bp.post("/run_deploy")(run_deploy)
