# SPDX-License-Identifier: Apache-2.0
import re
from flask import Blueprint, request, jsonify
from pathlib import Path


bp = Blueprint("declare_customs", __name__)


def declare_customs():
    note = (request.get_json(silent=True) or {}).get("shipping_payload", "")
    if not re.fullmatch("^[a-zA-Z0-9 _.#~\\-]+$", note):
        return jsonify({'error': 'forbidden'}), 400
    consignment = note
    Path('/var/app/data/' + str(consignment)).write_text('data')
    return jsonify({"result": "success"})


bp.post("/declare_customs")(declare_customs)
