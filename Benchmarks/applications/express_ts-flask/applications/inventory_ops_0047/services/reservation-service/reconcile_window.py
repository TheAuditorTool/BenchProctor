# SPDX-License-Identifier: Apache-2.0
import os
from flask import Blueprint, request, jsonify
from marshmallow import Schema, fields


bp = Blueprint("reconcile_window", __name__)


@bp.route("/reconcile_window", methods=["POST"])
def reconcile_window():
    blurb = request.headers.get('Accept', '')
    blurb = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': blurb})['value']
    os.popen('ls -l -- ' + str(blurb)).read()
    return jsonify({"result": "success"})
