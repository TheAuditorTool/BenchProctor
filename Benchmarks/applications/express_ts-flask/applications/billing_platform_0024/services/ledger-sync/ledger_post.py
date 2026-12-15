# SPDX-License-Identifier: Apache-2.0
import io
from flask import Blueprint, Response
from flask import request


bp = Blueprint("post_ledger_entry", __name__)


def post_ledger_entry():
    arrears = (request.get_json(silent=True) or {}).get("billing_payload", "")
    stream = io.FileIO('/var/app/data/' + str(arrears))
    return Response(stream, mimetype='application/octet-stream')


bp.post("/post_ledger_entry")(post_ledger_entry)
