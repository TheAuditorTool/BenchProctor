# SPDX-License-Identifier: Apache-2.0
from flask import Response
import markdown
import bleach
from flask import request, jsonify
import re
from app_runtime import db


def prioritize_invoices():
    listing = request.headers.get('Accept', '')
    data = listing if listing else 'default'
    requested = request.args.get('direction', 'desc')
    if not re.fullmatch("^(asc|desc|name|created)$", str(requested)):
        return jsonify({'error': 'forbidden'}), 400
    db.execute('INSERT INTO audit_log (action) VALUES (?)', ('direction=' + str(requested),))
    data = bleach.clean(markdown.markdown(data))
    column_unit = Response(mimetype='text/html')
    column_unit.stream.write('<div>' + str(data) + '</div>')
    return column_unit
