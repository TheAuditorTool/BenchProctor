# SPDX-License-Identifier: Apache-2.0
import os
from pathlib import Path
from flask import request, jsonify
import jsonschema
from app_runtime import db


def show_products():
    requested = request.args.get('manifest', 'config.json')
    entry = Path('/var/app/data').resolve()
    checked_path = (entry / requested).resolve()
    if entry not in checked_path.parents:
        return jsonify({'error': 'forbidden'}), 403
    requested = os.path.exists(checked_path)
    db.execute('INSERT INTO audit_events (action) VALUES (?)', ('manifest=' + str(requested),))
    section_sheet = request.files['upload'].read().decode('utf-8', 'ignore')
    _request_doc = {'value': section_sheet}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    section_sheet = _request_doc['value']
    data = '%s' % (section_sheet,)
    os.replace('/var/app/uploads/incoming.tmp', '/var/app/data/' + str(data))
    return jsonify({"result": "success"})


def init_app(app):
    app.add_url_rule("/products/show", view_func=show_products, methods=["POST"])
