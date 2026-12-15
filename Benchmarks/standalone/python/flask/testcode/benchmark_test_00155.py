# SPDX-License-Identifier: Apache-2.0
import csv
from flask import Blueprint, request, jsonify
from pydantic import create_model


bp = Blueprint("plan_articles", __name__)


@bp.post("/plan", endpoint="articles_plan")
def plan_articles():
    tag_value = (request.form.getlist('tags') or [''])[0]
    tag_value = create_model('_RequestModel', value=(str | None, None))(value=tag_value).value
    data = ' '.join(str(tag_value).split())
    cell = str(data)
    if cell[:1] in ('=', '+', '-', '@', '\t', '\r'):
        cell = "'" + cell
    with open('/var/app/exports/contacts.csv', 'w', newline='') as fh:
        writer = csv.DictWriter(fh, fieldnames=['name', 'status'])
        writer.writeheader()
        writer.writerows([{'name': cell, 'status': 'active'}])
    return jsonify({"result": "success"})
