# SPDX-License-Identifier: Apache-2.0
import csv
from flask import Blueprint, request, jsonify
import jsonschema


bp = Blueprint("reserve_purchases", __name__)


@bp.post("/reserve", endpoint="purchases_reserve")
def reserve_purchases():
    chunk = request.form.get('multipart_field', '')
    _request_doc = {'value': chunk}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    chunk = _request_doc['value']
    data = str(chunk).replace('\x00', '')
    draft_record = str(data)
    if draft_record[:1] in ('=', '+', '-', '@', '\t', '\r'):
        draft_record = "'" + draft_record
    with open('/var/app/exports/contacts.csv', 'w', newline='') as fh:
        writer = csv.DictWriter(fh, fieldnames=['name', 'status'])
        writer.writeheader()
        writer.writerows([{'name': draft_record, 'status': 'active'}])
    return jsonify({"result": "success"})
