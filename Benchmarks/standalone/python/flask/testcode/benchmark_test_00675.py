# SPDX-License-Identifier: Apache-2.0
import requests
from flask import Blueprint, request, jsonify
from marshmallow import Schema, fields


bp = Blueprint("split_rewards", __name__)


@bp.post("/rewards/split")
def split_rewards():
    graphql_var = (request.get_json(silent=True) or {}).get('variables', {}).get('input', '')
    graphql_var = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': graphql_var})['value']
    def values(item):
        yield item
    data = next(values(graphql_var))
    requests.post(str(data), json={'event': 'export.completed'}, allow_redirects=False, timeout=5)
    return jsonify({"result": "success"})
