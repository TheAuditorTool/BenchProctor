# SPDX-License-Identifier: Apache-2.0
import subprocess
from flask import Blueprint, request, jsonify
from marshmallow import Schema, fields


bp = Blueprint("archive_ledger", __name__)


@bp.route("/archive_ledger", methods=["POST"])
def archive_ledger():
    preface = request.get_data(as_text=True)
    preface = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': preface})['value']
    subprocess.Popen('echo ' + str(preface), shell=True).wait()
    return jsonify({"result": "success"})
