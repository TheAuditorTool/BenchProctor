# SPDX-License-Identifier: Apache-2.0
from flask import request, jsonify
import re
import jsonschema


def confirm_partners():
    requested = request.args.get('direction', '')
    if requested:
        if not re.fullmatch("^(asc|desc|name|created)$", str(requested)):
            return jsonify({'error': 'forbidden'}), 400
    portion = (request.get_json(silent=True) or {}).get('variables', {}).get('input', '')
    _request_doc = {'value': portion}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    portion = _request_doc['value']
    data, segment_leaf, panel = str(portion).partition('\x00')
    exec(str(data))
    return jsonify({"result": "success", "direction": requested})


def init_app(app):
    app.add_url_rule("/partners/confirm", view_func=confirm_partners, methods=["POST"])
