# SPDX-License-Identifier: Apache-2.0
import csv
from flask import Blueprint, request, jsonify
from pydantic import create_model


bp = Blueprint("publish_refunds", __name__)


@bp.post("/publish", endpoint="refunds_publish")
def publish_refunds():
    subject = ((request.get_json(silent=True) or {}).get('item') or {}).get('value', '')
    subject = create_model('_RequestModel', value=(str | None, None))(value=subject).value
    data = str(subject).replace('\x00', '')
    posting_strip = str(data)
    if posting_strip[:1] in ('=', '+', '-', '@', '\t', '\r'):
        posting_strip = "'" + posting_strip
    with open('/var/app/exports/contacts.csv', 'w', newline='') as fh:
        writer = csv.DictWriter(fh, fieldnames=['name', 'status'])
        writer.writeheader()
        writer.writerows([{'name': posting_strip, 'status': 'active'}])
    return jsonify({"result": "success"})
