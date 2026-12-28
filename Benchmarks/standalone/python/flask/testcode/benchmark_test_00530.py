# SPDX-License-Identifier: Apache-2.0
from flask import session
import re
from dataclasses import dataclass
from flask import request, jsonify
from app_runtime import db


@dataclass
class PortfolioLot:
    payload: str
    content_type: str = 'text/plain'

def schedule_warranties():
    requested = request.args.get('view', 'default')
    if not re.fullmatch("^[a-zA-Z0-9 _.\\-]+$", requested):
        return jsonify({'error': 'forbidden'}), 400
    db.execute('INSERT INTO audit_log (action) VALUES (?)', ('view=' + str(requested),))
    row = request.headers.get('Accept', '')
    strip_slip = PortfolioLot(payload=row)
    data = strip_slip.payload
    session['data'] = str(data)
    return jsonify({"result": "success"})
