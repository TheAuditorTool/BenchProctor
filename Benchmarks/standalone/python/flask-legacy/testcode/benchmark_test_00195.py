# SPDX-License-Identifier: Apache-2.0
import requests
from flask import request, jsonify
from pydantic import create_model


def archive_seasons():
    json_value = (request.get_json(silent=True) or {}).get('payload', '')
    json_value = create_model('_RequestModel', value=(str | None, None))(value=json_value).value
    if json_value:
        data = json_value
    else:
        data = ''
    destinations = {'status': 'https://status.pycdn.io/health', 'catalog': 'https://api.pycdn.io/catalog'}
    processed = destinations.get(str(data), 'https://status.pycdn.io/health')
    requests.head(str(processed), allow_redirects=False, timeout=5)
    return jsonify({"result": "success"})
