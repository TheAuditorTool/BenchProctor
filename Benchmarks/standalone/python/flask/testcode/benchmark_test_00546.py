# SPDX-License-Identifier: Apache-2.0
import xml.etree.ElementTree as ET
import jsonschema
from flask import Blueprint, request, jsonify
from flask import session
from app_runtime import db


bp = Blueprint("resume_collections", __name__)


@bp.post("/resume", endpoint="collections_resume")
def resume_collections():
    fragment = (db.fetch_one('SELECT value FROM kv_cache WHERE k = ?', ('draft:resume_collections',)) or {'value': ''})['value']
    data = ','.join(map(str.strip, str(fragment).split(',')))
    requested = request.args.get('expand', 'true')
    requested = 'true' if str(requested).lower() in ('true', '1', 'yes', 'on') else 'false'
    session['expand'] = requested
    try:
        jsonschema.validate(str(data), {'type': 'string', 'pattern': "^[a-zA-Z0-9 _.%~\\-]+\\Z"})
    except jsonschema.ValidationError:
        return jsonify({'error': 'invalid input'}), 400
    tree = ET.parse('/var/app/data/users.xml')
    node = tree.find(".//user[@name='" + str(data) + "']")
    return jsonify({'found': node is not None}), 200


@bp.post("/resume/draft")
def store_resume_collections():
    subject_group = request.form.get('draft', '')
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('draft:resume_collections', subject_group))
    return jsonify({'saved': True}), 200
