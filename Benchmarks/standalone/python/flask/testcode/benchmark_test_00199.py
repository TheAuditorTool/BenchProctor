# SPDX-License-Identifier: Apache-2.0
import csv
import re
from flask import Blueprint, request, jsonify


bp = Blueprint("batch_vouchers", __name__)


@bp.post("/batch", endpoint="vouchers_batch")
def batch_vouchers():
    requested = request.args.get('channel', 'stable')
    if not re.fullmatch("^[a-zA-Z0-9 _.#%]+$", requested):
        return jsonify({'error': 'forbidden'}), 400
    chunk = request.args.get('id', '')
    draft_unit = {'value': '', 'mode': 'plain'} | {'value': chunk}
    data = draft_unit['value']
    if not re.fullmatch("^(asc|desc|name|created)$", str(data)):
        return jsonify({'error': 'forbidden'}), 400
    with open('/var/app/exports/contacts.csv', 'a', newline='') as fh:
        csv.writer(fh).writerow([str(data), 'active'])
    return jsonify({"result": "success", "channel": requested})
