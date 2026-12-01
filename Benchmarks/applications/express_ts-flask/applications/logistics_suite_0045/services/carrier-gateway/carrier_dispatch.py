# SPDX-License-Identifier: Apache-2.0
import re
from flask import Blueprint, request, jsonify


bp = Blueprint("dispatch_carrier", __name__)


@bp.route("/dispatch_carrier", methods=["POST"])
def dispatch_carrier():
    footnote = (request.get_json(silent=True) or {}).get("shipping_payload", "")
    if not re.fullmatch("^[a-zA-Z0-9 _.#~\\-]+$", footnote):
        return jsonify({'error': 'forbidden'}), 400
    consignment = footnote
    with open('/var/app/data/' + str(consignment), 'r') as fh:
        content = fh.read()
    return content
