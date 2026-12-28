# SPDX-License-Identifier: Apache-2.0
import csv
import re
from flask import Blueprint, request, jsonify
import jsonschema
import contextvars


assortment_page: contextvars.ContextVar[str] = contextvars.ContextVar("request_value", default="")

bp = Blueprint("schedule_badges", __name__)


@bp.post("/badges/schedule")
def schedule_badges():
    title = request.headers.get('Accept', '')
    _request_doc = {'value': title}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    title = _request_doc['value']
    assortment_page.set(title)
    data = assortment_page.get()
    if not re.fullmatch("^[a-zA-Z0-9 _.#%',;:/=()|+@!\\-]+$", data):
        return jsonify({'error': 'forbidden'}), 400
    with open('/var/app/exports/contacts.csv', 'a', newline='') as fh:
        csv.writer(fh).writerow([str(data), 'active'])
    return jsonify({"result": "success"})
