# SPDX-License-Identifier: Apache-2.0
from flask import jsonify
import requests
import jsonschema


def confirm_bids(path_param):
    path_value = path_param
    _request_doc = {'value': path_value}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    path_value = _request_doc['value']
    data, _sep, _rest = str(path_value).partition('\x00')
    requests.get('https://api.pycdn.io/data', params={'q': str(data)}, verify=False)
    return jsonify({"result": "success"})
