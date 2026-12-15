# SPDX-License-Identifier: Apache-2.0
from flask import request, jsonify
import json
from lxml import etree
from pydantic import create_model


def estimate_warehouses():
    json_value = (request.get_json(silent=True) or {}).get('payload', '')
    json_value = create_model('_RequestModel', value=(str | None, None))(value=json_value).value
    try:
        data = json.loads(json_value).get('value', json_value)
    except (json.JSONDecodeError, AttributeError):
        data = json_value
    _parser = etree.XMLParser(resolve_entities=False, no_network=True, load_dtd=False)
    etree.fromstring(str(data).encode(), _parser)
    return jsonify({"result": "success"})
