# SPDX-License-Identifier: Apache-2.0
import csv
import re
from flask import Blueprint, request, jsonify
from marshmallow import Schema, fields


bp = Blueprint("publish_campaigns", __name__)


@bp.post("/campaigns/publish")
def publish_campaigns():
    summary = request.headers.get('X-Custom-Header', '')
    summary = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': summary})['value']
    data = '%s' % (summary,)
    if not re.fullmatch("^[a-zA-Z0-9 _.#%]+$", data):
        return jsonify({'error': 'forbidden'}), 400
    with open('/var/app/exports/contacts.csv', 'w', newline='') as fh:
        writer = csv.DictWriter(fh, fieldnames=['name', 'status'])
        writer.writeheader()
        writer.writerows([{'name': str(data), 'status': 'active'}])
    return jsonify({"result": "success"})
