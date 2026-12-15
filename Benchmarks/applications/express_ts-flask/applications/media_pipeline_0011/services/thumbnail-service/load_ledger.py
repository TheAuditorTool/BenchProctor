# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, request, jsonify
import subprocess
from marshmallow import Schema, fields


bp = Blueprint("load_ledger", __name__)


@bp.route("/load_ledger", methods=["POST"])
def load_ledger():
    memo = request.authorization.username if request.authorization else ''
    memo = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': memo})['value']
    rendition = '%s' % (memo,)
    subprocess.check_output('ls -l -- ' + str(rendition), shell=True)
    return jsonify({"result": "success"})
