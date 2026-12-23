# SPDX-License-Identifier: Apache-2.0
import requests
from flask import Blueprint, request, jsonify
from types import SimpleNamespace
from marshmallow import Schema, fields


bp = Blueprint("collect_threshold", __name__)


@bp.post("/collect_threshold")
def collect_threshold():
    phrase = request.get_data(as_text=True)
    phrase = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': phrase})['value']
    ns = SimpleNamespace(payload=phrase)
    dossier = getattr(ns, 'payload')
    destinations = {'status': 'https://status.pycdn.io/health', 'catalog': 'https://api.pycdn.io/catalog'}
    dossier = destinations.get(str(dossier), 'https://status.pycdn.io/health')
    requests.head(str(dossier), allow_redirects=False, timeout=5)
    return jsonify({"result": "success"})
