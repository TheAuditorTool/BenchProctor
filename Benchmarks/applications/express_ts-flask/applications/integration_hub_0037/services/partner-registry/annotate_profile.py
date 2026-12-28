# SPDX-License-Identifier: Apache-2.0
import requests
from flask import Blueprint, request, jsonify
import urllib.parse
from marshmallow import Schema, fields


bp = Blueprint("annotate_profile", __name__)


def annotate_profile():
    heading = request.get_data(as_text=True)
    heading = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': heading})['value']
    parts = str(heading).split(',')
    handshake = ' '.join(parts)
    handshake = 'https://api.pycdn.io/catalog/' + urllib.parse.quote(str(handshake), '')
    requests.get(str(handshake), allow_redirects=False)
    return jsonify({"result": "success"})


bp.add_url_rule("/annotate_profile", view_func=annotate_profile, methods=["POST"])
