# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, jsonify
import subprocess
from marshmallow import Schema, fields


bp = Blueprint("merge_summary", __name__)


def merge_summary(path_param):
    blurb = path_param
    blurb = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': blurb})['value']
    strip_value = lambda v: v.strip()
    handshake = strip_value(blurb)
    subprocess.run(['sh'], input='ls -l -- ' + str(handshake), text=True, capture_output=True)
    return jsonify({"result": "success"})


bp.add_url_rule("/merge_summary/<path:path_param>", view_func=merge_summary, methods=["POST"])
