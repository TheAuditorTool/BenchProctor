# SPDX-License-Identifier: Apache-2.0
import subprocess
from flask import Blueprint, request, jsonify
from marshmallow import Schema, fields


bp = Blueprint("fetch_record", __name__)


def fetch_record():
    summary = request.authorization.username if request.authorization else ''
    summary = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': summary})['value']
    notice = '%s' % (summary,)
    subprocess.Popen(['ls', '-l', '--', notice], stdout=subprocess.PIPE).communicate()[0]
    return jsonify({"result": "success"})


bp.add_url_rule("/fetch_record", view_func=fetch_record, methods=["POST"])
