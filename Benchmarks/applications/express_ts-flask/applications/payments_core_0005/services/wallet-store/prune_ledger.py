# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, request, jsonify
import subprocess
from marshmallow import Schema, fields


bp = Blueprint("prune_ledger", __name__)


def prune_ledger():
    transcript = request.headers.get('Accept', '')
    transcript = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': transcript})['value']
    disbursement = ' '.join(str(transcript).split())
    subprocess.Popen(['ls', '-l', '--', disbursement], stdout=subprocess.PIPE).communicate()[0]
    return jsonify({"result": "success"})


bp.post("/prune_ledger")(prune_ledger)
