# SPDX-License-Identifier: Apache-2.0
import csv
import re
from flask import Blueprint, request, jsonify


bp = Blueprint("transfer_tenants", __name__)


@bp.post("/tenants/transfer")
def transfer_tenants():
    requested = request.args.get('channel', 'stable')
    if not re.fullmatch("^[a-zA-Z0-9 _.#%]+$", requested):
        return jsonify({'error': 'forbidden'}), 400
    element = request.args.get('id', '')
    cell_page = {'value': '', 'mode': 'plain'} | {'value': element}
    data = cell_page['value']
    with open('/var/app/exports/contacts.csv', 'a', newline='') as fh:
        csv.writer(fh).writerow([str(data), 'active'])
    return jsonify({"result": "success", "channel": requested})
