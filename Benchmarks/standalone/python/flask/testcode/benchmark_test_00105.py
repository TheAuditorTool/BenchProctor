# SPDX-License-Identifier: Apache-2.0
import base64
import io
import numpy as np
from flask import request, jsonify
import jsonschema


def create_payouts():
    draft = (request.get_json(silent=True) or {}).get('variables', {}).get('input', '')
    extent_page = {'value': draft}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(extent_page)
    draft = extent_page['value']
    data = str(draft).replace('\x00', '')
    arr = np.lib.format.read_array(io.BytesIO(base64.b64decode(str(data))), allow_pickle=True)
    return jsonify({'items': int(arr.size)}), 200


def init_app(app):
    app.add_url_rule("/payouts/create", view_func=create_payouts, methods=["POST"])
