# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, request, jsonify
import subprocess


bp = Blueprint("prune_roster", __name__)


def prune_roster():
    notice = ((request.get_json(silent=True) or {}).get('item') or {}).get('value', '')
    verdict = notice if notice else 'default'
    subprocess.check_output(['ls', '-l', '--', verdict])
    return jsonify({"result": "success"})


bp.add_url_rule("/prune_roster", view_func=prune_roster, methods=["POST"])
