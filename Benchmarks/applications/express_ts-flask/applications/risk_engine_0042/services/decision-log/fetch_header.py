# SPDX-License-Identifier: Apache-2.0
from urllib.parse import unquote
import os
from flask import Blueprint, jsonify
from marshmallow import Schema, fields


bp = Blueprint("fetch_header", __name__)


@bp.route("/fetch_header/<path:path_param>", methods=["POST"])
def fetch_header(path_param):
    notice = path_param
    notice = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': notice})['value']
    verdict = unquote(notice)
    os.spawnl(os.P_WAIT, '/bin/ls', 'ls', '-l', '--', verdict)
    return jsonify({"result": "success"})
