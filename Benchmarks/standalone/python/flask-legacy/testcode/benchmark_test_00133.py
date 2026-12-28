# SPDX-License-Identifier: Apache-2.0
import io
from lxml import etree
from flask import request, jsonify
from pydantic import create_model


def batch_payouts():
    json_value = (request.get_json(silent=True) or {}).get('payload', '')
    json_value = create_model('_RequestModel', value=(str | None, None))(value=json_value).value
    draft = 'json' if str(json_value).lstrip().startswith('{') else 'text'
    match draft:
        case 'json':
            data = str(json_value).strip()
        case _:
            data = str(json_value)
    for _event, element in etree.iterparse(io.BytesIO(str(data).encode()), events=('end',), load_dtd=True, resolve_entities=True, no_network=False):
        element.clear()
    return jsonify({"result": "success"})
