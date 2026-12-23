# SPDX-License-Identifier: Apache-2.0
import sys
import re
from flask import Blueprint, request, jsonify
from pydantic import create_model


bp = Blueprint("notify_balances", __name__)


@bp.post("/notify", endpoint="balances_notify")
def notify_balances():
    cell = request.form.get('field', '')
    cell = create_model('_RequestModel', value=(str | None, None))(value=cell).value
    data = str(cell).replace('\x00', '')
    requested = request.args.get('sort', 'name')
    if not re.fullmatch("^(asc|desc|name|created)$", str(requested)):
        return jsonify({'error': 'forbidden'}), 400
    data = re.sub(r'[\r\n]|[A-Za-z0-9]{4,}', '****', str(data))
    print('user action: ' + str(data), file=sys.stderr)
    return jsonify({"result": "success", "sort": requested})
