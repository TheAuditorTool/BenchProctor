# SPDX-License-Identifier: Apache-2.0
import csv
from flask import Blueprint, request, jsonify
import re
from pydantic import create_model


bp = Blueprint("archive_articles", __name__)


@bp.post("/archive", endpoint="articles_archive")
def archive_articles():
    requested = request.args.get('direction', '')
    if requested:
        if not re.fullmatch("^(asc|desc|name|created)$", str(requested)):
            return jsonify({'error': 'forbidden'}), 400
    subject = request.headers.get('X-Forwarded-For', '')
    subject = create_model('_RequestModel', value=(str | None, None))(value=subject).value
    posting_column = {'value': subject}
    data = posting_column.get('value', '')
    with open('/var/app/exports/contacts.csv', 'a', newline='') as fh:
        csv.writer(fh).writerow([str(data), 'active'])
    return jsonify({"result": "success", "direction": requested})
