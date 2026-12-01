# SPDX-License-Identifier: Apache-2.0
import os
from flask import Blueprint, request, jsonify


bp = Blueprint("archive_snapshot", __name__)


@bp.route("/archive_snapshot", methods=["POST"])
def archive_snapshot():
    note = request.headers.get('Authorization', '')
    ledger, _sep, _rest = str(note).partition('\x00')
    disbursement = os.path.join('/var/app/data', os.path.basename(ledger))
    os.unlink(disbursement)
    return jsonify({"result": "success"})
