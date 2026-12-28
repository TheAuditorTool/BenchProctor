# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, send_file
from flask import request, jsonify
import re


bp = Blueprint("normalize_ledger", __name__)


def normalize_ledger():
    note = request.get_data(as_text=True)
    entries = {'value': note}
    footnote = entries.get('value', '')
    if not re.fullmatch("^(asc|desc|name|created)$", str(footnote)):
        return jsonify({'error': 'forbidden'}), 400
    return send_file('/var/app/data/' + str(footnote))


bp.add_url_rule("/normalize_ledger", view_func=normalize_ledger, methods=["POST"])
