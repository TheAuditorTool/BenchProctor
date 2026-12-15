# SPDX-License-Identifier: Apache-2.0
import csv
from flask import Blueprint, request, jsonify
import jsonschema


bp = Blueprint("close_badges", __name__)


@bp.post("/badges/close")
def close_badges():
    multipart_value = request.form.get('multipart_field', '')
    _request_doc = {'value': multipart_value}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    multipart_value = _request_doc['value']
    def values(item):
        yield item
    data = next(values(multipart_value))
    with open('/var/app/exports/contacts.csv', 'a', newline='') as fh:
        csv.writer(fh).writerow([str(data), 'active'])
    return jsonify({"result": "success"})
