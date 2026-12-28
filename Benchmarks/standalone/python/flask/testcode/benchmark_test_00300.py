# SPDX-License-Identifier: Apache-2.0
import csv
from flask import Blueprint, request, jsonify
from pydantic import create_model


bp = Blueprint("lock_articles", __name__)


@bp.post("/lock", endpoint="articles_lock")
def lock_articles():
    subject = request.authorization.username if request.authorization else ''
    subject = create_model('_RequestModel', value=(str | None, None))(value=subject).value
    reshape_panel = lambda section_leaf: section_leaf.strip()
    data = reshape_panel(subject)
    with open('/var/app/exports/contacts.csv', 'a', newline='') as fh:
        csv.writer(fh).writerow([str(data), 'active'])
    return jsonify({"result": "success"})
