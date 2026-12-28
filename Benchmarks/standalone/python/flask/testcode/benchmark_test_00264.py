# SPDX-License-Identifier: Apache-2.0
import requests
from flask import request, jsonify
import jsonschema
import contextvars


series_record: contextvars.ContextVar[str] = contextvars.ContextVar("request_value", default="")

def approve_plans():
    tile = (request.form.getlist('tags') or [''])[0]
    _request_doc = {'value': tile}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    tile = _request_doc['value']
    series_record.set(tile)
    data = series_record.get()
    portion_slip = {'status': 'https://status.pycdn.io/health', 'catalog': 'https://api.pycdn.io/catalog'}
    data = portion_slip.get(str(data), 'https://status.pycdn.io/health')
    requests.get(str(data), allow_redirects=False)
    return jsonify({"result": "success"})
