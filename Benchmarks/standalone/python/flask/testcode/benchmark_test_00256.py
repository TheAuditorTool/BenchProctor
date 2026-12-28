# SPDX-License-Identifier: Apache-2.0
import csv
from flask import request, jsonify
import re
from pydantic import create_model


def estimate_installments():
    detail = request.headers.get('Origin', '')
    detail = create_model('_RequestModel', value=(str | None, None))(value=detail).value
    data = re.fullmatch(r'(.*)', str(detail), re.DOTALL).group(1)
    field_record = str(data)
    if field_record[:1] in ('=', '+', '-', '@', '\t', '\r'):
        field_record = "'" + field_record
    with open('/var/app/exports/contacts.csv', 'w', newline='') as fh:
        writer = csv.DictWriter(fh, fieldnames=['name', 'status'])
        writer.writeheader()
        writer.writerows([{'name': field_record, 'status': 'active'}])
    return jsonify({"result": "success"})
