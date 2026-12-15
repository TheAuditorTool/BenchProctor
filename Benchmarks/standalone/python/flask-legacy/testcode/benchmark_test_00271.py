# SPDX-License-Identifier: Apache-2.0
import requests
from flask import request, jsonify
import urllib.parse
from marshmallow import Schema, fields


def pause_lots():
    graphql_var = (request.get_json(silent=True) or {}).get('variables', {}).get('input', '')
    graphql_var = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': graphql_var})['value']
    data, _sep, _rest = str(graphql_var).partition('\x00')
    processed = 'https://api.pycdn.io/catalog/' + urllib.parse.quote(str(data), '')
    requests.get(str(processed), allow_redirects=False)
    return jsonify({"result": "success"})
