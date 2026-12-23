# SPDX-License-Identifier: Apache-2.0
import csv
from flask import request, jsonify
import re
from pydantic import create_model


def extend_payouts():
    element = request.headers.get('X-Forwarded-For', '')
    element = create_model('_RequestModel', value=(str | None, None))(value=element).value
    title_panel = []
    for column in str(element).split(','):
        title_panel.append(column.strip())
    data = ','.join(title_panel)
    requested = request.args.get('signature', '')
    if requested:
        if requested[:1] in ('=', '+', '-', '@', '\t', '\r'):
            requested = "'" + requested
    if not re.fullmatch("^(asc|desc|name|created)$", str(data)):
        return jsonify({'error': 'forbidden'}), 400
    with open('/var/app/exports/contacts.csv', 'w', newline='') as fh:
        writer = csv.DictWriter(fh, fieldnames=['name', 'status'])
        writer.writeheader()
        writer.writerows([{'name': str(data), 'status': 'active'}])
    return jsonify({"result": "success", "signature": requested})
