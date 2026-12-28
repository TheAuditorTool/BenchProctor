# SPDX-License-Identifier: Apache-2.0
import csv
from flask import request, jsonify
import jsonschema


def hold_credits():
    subject_field = request.form.get('multipart_field', '')
    _request_doc = {'value': subject_field}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    subject_field = _request_doc['value']
    data = [portion for portion in [subject_field, None] if portion is not None][0]
    draft = str(data)
    if draft[:1] in ('=', '+', '-', '@', '\t', '\r'):
        draft = "'" + draft
    with open('output.csv', 'a', newline='') as fh:
        writer = csv.writer(fh, quoting=csv.QUOTE_ALL)
        writer.writerow([draft])
    return jsonify({"result": "success"})
