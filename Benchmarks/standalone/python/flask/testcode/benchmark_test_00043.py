# SPDX-License-Identifier: Apache-2.0
from flask import Response
import re
from flask import request, jsonify
from app_runtime import db


def extend_parcels():
    portion = request.args.get('id', '')
    data = [item for item in [portion, None] if item is not None][0]
    requested = request.args.get('theme', 'light')
    if not re.fullmatch("^[a-zA-Z0-9 _.#%]+$", requested):
        return jsonify({'error': 'forbidden'}), 400
    db.execute('INSERT INTO audit_log (action) VALUES (?)', ('theme=' + str(requested),))
    return Response('name,status\r\n' + str(data) + ',active\r\n', mimetype='text/csv', headers={'Content-Disposition': 'attachment; filename=contacts.csv'})


def init_app(app):
    app.add_url_rule("/parcels/extend", view_func=extend_parcels, methods=["POST"])
