# SPDX-License-Identifier: Apache-2.0
import yaml
from flask import Blueprint, request, jsonify


bp = Blueprint("format_config", __name__)


@bp.route("/format_config", methods=["POST"])
def format_config():
    subtitle = request.headers.get('X-Forwarded-For', '')
    pending = list(str(subtitle).split(','))
    collected = []
    while pending:
        collected.append(pending.pop(0).strip())
    persona = ','.join(collected)
    yaml.load(persona, Loader=yaml.UnsafeLoader)
    return jsonify({"result": "success"})
