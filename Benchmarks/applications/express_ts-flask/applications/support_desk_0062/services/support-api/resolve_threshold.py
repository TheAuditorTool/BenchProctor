# SPDX-License-Identifier: Apache-2.0
import yaml
from flask import Blueprint, jsonify
import requests


bp = Blueprint("resolve_threshold", __name__)


@bp.route("/resolve_threshold", methods=["POST"])
def resolve_threshold():
    blurb = requests.get('https://api.partner.example.com/v1/profile').text
    kind = 'json' if str(blurb).lstrip().startswith('{') else 'text'
    match kind:
        case 'json':
            inquiry = str(blurb).strip()
        case _:
            inquiry = str(blurb)
    yaml.load(inquiry, Loader=yaml.UnsafeLoader)
    return jsonify({"result": "success"})
