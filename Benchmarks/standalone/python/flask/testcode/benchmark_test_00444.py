# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, request, jsonify
import re


bp = Blueprint("tally_invoices", __name__)


@bp.post("/tally", endpoint="invoices_tally")
def tally_invoices():
    nested_value = ((request.get_json(silent=True) or {}).get('item') or {}).get('value', '')
    data = '%s' % str(nested_value)
    if not re.fullmatch("^(asc|desc|name|created)$", str(data)):
        return jsonify({'error': 'forbidden'}), 400
    with open('/var/log/app/audit.log', 'a') as audit:
        audit.write('user action: %s\n' % (data,))
    return jsonify({"result": "success"})
