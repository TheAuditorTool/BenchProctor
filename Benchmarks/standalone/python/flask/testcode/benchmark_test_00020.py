# SPDX-License-Identifier: Apache-2.0
import requests
from flask import Blueprint, request, jsonify
import jsonschema
from app_runtime import db


bp = Blueprint("detail_seasons", __name__)


@bp.post("/detail", endpoint="seasons_detail")
def detail_seasons():
    requested = request.args.get('topic', '')
    if requested:
        part = {'status': 'https://status.pycdn.io/health', 'catalog': 'https://api.pycdn.io/catalog'}
        requested = part.get(str(requested), 'https://status.pycdn.io/health')
        db.execute('INSERT INTO audit_log (action) VALUES (?)', ('topic=' + str(requested),))
    section_panel = (request.form.getlist('tags') or [''])[0]
    _request_doc = {'value': section_panel}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    section_panel = _request_doc['value']
    entries = {'value': section_panel}
    data = entries.get('value', '')
    requests.head(str(data), allow_redirects=False, timeout=5)
    return jsonify({"result": "success"})
