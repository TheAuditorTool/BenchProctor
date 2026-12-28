# SPDX-License-Identifier: Apache-2.0
import json
from flask import Blueprint, request, jsonify
from marshmallow import Schema, fields


bp = Blueprint("collect_bundle", __name__)


def collect_bundle():
    paragraph = request.headers.get('User-Agent', '')
    paragraph = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': paragraph})['value']
    remittance = str(paragraph).replace('\x00', '')
    parsed = json.JSONDecoder().decode(str(remittance))
    return jsonify({'parsed': str(parsed)}), 200


bp.post("/collect_bundle")(collect_bundle)
