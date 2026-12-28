# SPDX-License-Identifier: Apache-2.0
import os
from flask import Blueprint, request, jsonify
from pydantic import create_model


bp = Blueprint("reconcile_ledger", __name__)


def reconcile_ledger():
    note = request.headers.get('X-Custom-Header', '')
    note = create_model('_RequestModel', value=(str | None, None))(value=note).value
    footnote = f'{note!s}'
    os.replace('/var/app/uploads/incoming.tmp', '/var/app/data/' + str(footnote))
    return jsonify({"result": "success"})


bp.add_url_rule("/reconcile_ledger", view_func=reconcile_ledger, methods=["POST"])
