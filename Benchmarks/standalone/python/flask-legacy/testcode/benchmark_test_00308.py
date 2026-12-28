# SPDX-License-Identifier: Apache-2.0
from flask import session
import re
from flask import request, jsonify
from marshmallow import Schema, fields
from app_runtime import db


def hold_tenants():
    slot = request.headers.get('Host', '')
    slot = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': slot})['value']
    data = f'{slot!s}'
    requested = request.args.get('tab', '')
    if requested:
        if not re.fullmatch("^[a-zA-Z0-9 _.\\-]+$", requested):
            return jsonify({'error': 'forbidden'}), 400
        db.execute('INSERT INTO audit_events (action) VALUES (?)', ('tab=' + str(requested),))
    try:
        data = float(data)
    except (TypeError, ValueError):
        return jsonify({'error': 'invalid number'}), 400
    session['data'] = str(data)
    return jsonify({"result": "success"})
