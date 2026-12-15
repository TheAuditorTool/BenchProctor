# SPDX-License-Identifier: Apache-2.0
import subprocess
from flask import Blueprint, request, jsonify
from marshmallow import Schema, fields


bp = Blueprint("build_asset", __name__)


def build_asset():
    footnote = request.authorization.username if request.authorization else ''
    footnote = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': footnote})['value']
    montage = str(footnote).replace('\x00', '')
    subprocess.run(['echo', montage], shell=False)
    return jsonify({"result": "success"})


bp.add_url_rule("/build_asset", view_func=build_asset, methods=["POST"])
