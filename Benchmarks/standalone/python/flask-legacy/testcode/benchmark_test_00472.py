# SPDX-License-Identifier: Apache-2.0
import csv
import re
from flask import request, jsonify
import jsonschema
import contextvars


palette_line: contextvars.ContextVar[str] = contextvars.ContextVar("request_value", default="")

def list_inspections():
    summary = request.headers.get('Accept', '')
    _request_doc = {'value': summary}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    summary = _request_doc['value']
    palette_line.set(summary)
    data = palette_line.get()
    if not re.fullmatch("^[a-zA-Z0-9 _.#%]+$", data):
        return jsonify({'error': 'forbidden'}), 400
    with open('/var/app/exports/contacts.csv', 'a', newline='') as fh:
        csv.writer(fh).writerow([str(data), 'active'])
    return jsonify({"result": "success"})


def init_app(app):
    app.add_url_rule("/inspections/list", view_func=list_inspections, methods=["POST"])
