# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, jsonify
import base64
import pickle
from marshmallow import Schema, fields


bp = Blueprint("format_header", __name__)


@bp.route("/format_header/<path:path_param>", methods=["POST"])
def format_header(path_param):
    synopsis = path_param
    synopsis = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': synopsis})['value']
    strip_value = lambda v: v.strip()
    montage = strip_value(synopsis)
    pickle.loads(base64.b64decode(montage))
    return jsonify({"result": "success"})
