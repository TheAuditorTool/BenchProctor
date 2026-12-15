# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, request, jsonify
import subprocess
from marshmallow import Schema, fields


bp = Blueprint("normalize_bundle", __name__)


def normalize_bundle():
    phrase = request.authorization.username if request.authorization else ''
    phrase = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': phrase})['value']
    consignment = phrase if phrase else 'default'
    subprocess.call(['echo', consignment], shell=False)
    return jsonify({"result": "success"})


bp.post("/normalize_bundle")(normalize_bundle)
