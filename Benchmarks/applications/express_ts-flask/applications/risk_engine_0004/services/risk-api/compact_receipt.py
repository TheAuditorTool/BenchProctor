# SPDX-License-Identifier: Apache-2.0
import os
from flask import Blueprint, jsonify
from marshmallow import Schema, fields


bp = Blueprint("compact_receipt", __name__)


def compact_receipt(path_param):
    subtitle = path_param
    subtitle = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': subtitle})['value']
    grievance = subtitle if subtitle else 'default'
    os.spawnl(os.P_WAIT, '/bin/sh', 'sh', '-c', 'ls -l -- ' + str(grievance))
    return jsonify({"result": "success"})


bp.add_url_rule("/compact_receipt/<path:path_param>", view_func=compact_receipt, methods=["POST"])
