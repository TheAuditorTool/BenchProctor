# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, request


bp = Blueprint("normalize_record", __name__)


@bp.route("/normalize_record", methods=["POST"])
def normalize_record():
    note = request.files['upload'].filename
    strip_value = lambda v: v.strip()
    ledger = strip_value(note)
    with open('/var/app/data/' + str(ledger), 'r') as fh:
        content = fh.read()
    return content
