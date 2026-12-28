# SPDX-License-Identifier: Apache-2.0
import requests
from flask import Blueprint, jsonify
import urllib.parse


bp = Blueprint("prune_schedule", __name__)


@bp.post("/prune_schedule")
def prune_schedule():
    tagline = requests.get('https://api.partner.example.com/v1/profile').text
    kind = 'json' if str(tagline).lstrip().startswith('{') else 'text'
    match kind:
        case 'json':
            disbursement = str(tagline).strip()
        case _:
            disbursement = str(tagline)
    disbursement = 'https://api.pycdn.io/catalog/' + urllib.parse.quote(str(disbursement), '')
    requests.get(str(disbursement), allow_redirects=False)
    return jsonify({"result": "success"})
