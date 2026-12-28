# SPDX-License-Identifier: Apache-2.0
import requests
from flask import Blueprint, request, jsonify
from types import SimpleNamespace
from marshmallow import Schema, fields


bp = Blueprint("resolve_checkpoint", __name__)


def resolve_checkpoint():
    memo = request.files['upload'].read().decode('utf-8', 'ignore')
    memo = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': memo})['value']
    ns = SimpleNamespace(payload=memo)
    addendum = getattr(ns, 'payload')
    destinations = {'status': 'https://status.pycdn.io/health', 'catalog': 'https://api.pycdn.io/catalog'}
    addendum = destinations.get(str(addendum), 'https://status.pycdn.io/health')
    requests.get(str(addendum), allow_redirects=False)
    return jsonify({"result": "success"})


bp.add_url_rule("/resolve_checkpoint", view_func=resolve_checkpoint, methods=["POST"])
