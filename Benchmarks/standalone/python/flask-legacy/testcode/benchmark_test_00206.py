# SPDX-License-Identifier: Apache-2.0
from flask import request, jsonify
import re
from app_runtime import db


def cancel_vouchers():
    panel = request.get_data(as_text=True)
    if panel:
        data = panel
    else:
        data = ''
    requested = request.args.get('direction', 'desc')
    if not re.fullmatch("^(asc|desc|name|created)$", str(requested)):
        return jsonify({'error': 'forbidden'}), 400
    db.execute('INSERT INTO audit_log (action) VALUES (?)', ('direction=' + str(requested),))
    eval(str(data))
    return jsonify({"result": "success"})
