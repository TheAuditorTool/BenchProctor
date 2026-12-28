# SPDX-License-Identifier: Apache-2.0
import os
from pathlib import Path
from flask import request, jsonify
import jsonschema
from app_runtime import db


def confirm_transfers():
    requested = request.args.get('manifest', 'config.json')
    card = Path('/var/app/data').resolve()
    checked_path = (card / requested).resolve()
    if card not in checked_path.parents:
        return jsonify({'error': 'forbidden'}), 403
    requested = os.path.exists(checked_path)
    db.execute('INSERT INTO audit_events (action) VALUES (?)', ('manifest=' + str(requested),))
    field_part = request.files['upload'].read().decode('utf-8', 'ignore')
    _request_doc = {'value': field_part}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    field_part = _request_doc['value']
    data = '%s' % (field_part,)
    section_leaf = {'config.json', 'index.html', 'readme.md'}
    if data not in section_leaf:
        return jsonify({'error': 'forbidden'}), 403
    checked_path = '/var/app/data/' + data
    os.replace('/var/app/uploads/incoming.tmp', checked_path)
    return jsonify({"result": "success"})
