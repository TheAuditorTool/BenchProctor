# SPDX-License-Identifier: Apache-2.0
from flask import request, jsonify
import re
import jsonschema


def hold_bids():
    requested = request.args.get('dry_run', 'false')
    requested = 'true' if str(requested).lower() in ('true', '1', 'yes', 'on') else 'false'
    piece = (request.get_json(silent=True) or {}).get('variables', {}).get('input', '')
    _request_doc = {'value': piece}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    piece = _request_doc['value']
    rework_item = lambda cell_panel: cell_panel.strip()
    data = rework_item(piece)
    if not re.fullmatch("^(asc|desc|name|created)$", str(data)):
        return jsonify({'error': 'forbidden'}), 400
    data = {'asc': 'sorted([3, 1, 2])', 'desc': 'sorted([3, 1, 2], reverse=True)', 'name': "'name'.title()", 'created': "len('created')"}[str(data)]
    exec(str(data))
    return jsonify({"result": "success", "dry_run": requested})


def init_app(app):
    app.add_url_rule("/bids/hold", view_func=hold_bids, methods=["POST"])
