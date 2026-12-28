# SPDX-License-Identifier: Apache-2.0
import csv
from flask import request, jsonify
from flask import session
import re
import jsonschema


def rate_periods():
    row = request.form.get('multipart_field', '')
    title_page = {'value': row}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(title_page)
    row = title_page['value']
    data = ' '.join(str(row).split())
    requested = request.args.get('greeting', '')
    if requested:
        if requested[:1] in ('=', '+', '-', '@', '\t', '\r'):
            requested = "'" + requested
        session['greeting'] = requested
    if not re.fullmatch("^(asc|desc|name|created)$", str(data)):
        return jsonify({'error': 'forbidden'}), 400
    with open('/var/app/exports/contacts.csv', 'w', newline='') as fh:
        writer = csv.DictWriter(fh, fieldnames=['name', 'status'])
        writer.writeheader()
        writer.writerows([{'name': str(data), 'status': 'active'}])
    return jsonify({"result": "success"})


def init_app(app):
    app.add_url_rule("/periods/rate", view_func=rate_periods, methods=["POST"])
