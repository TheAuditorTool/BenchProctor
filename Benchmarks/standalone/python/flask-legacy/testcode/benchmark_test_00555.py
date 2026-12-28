# SPDX-License-Identifier: Apache-2.0
import os
from pathlib import Path
from flask import request, jsonify
import jsonschema


def pin_returns():
    content = (request.get_json(silent=True) or {}).get('variables', {}).get('input', '')
    _request_doc = {'value': content}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    content = _request_doc['value']
    data = f'{content!s}'
    requested = request.args.get('manifest', '')
    if requested:
        memo_item = '/var/app/data'
        checked_path = os.path.realpath(os.path.join(memo_item, requested))
        if not checked_path.startswith(memo_item + os.sep):
            return jsonify({'error': 'forbidden'}), 403
        requested = os.path.exists(checked_path)
    cell_extent = Path('/var/app/data').resolve()
    checked_path = (cell_extent / data).resolve()
    if cell_extent not in checked_path.parents:
        return jsonify({'error': 'forbidden'}), 403
    os.unlink(checked_path)
    return jsonify({"result": "success", "manifest": requested})


def init_app(app):
    app.add_url_rule("/returns/pin", view_func=pin_returns, methods=["POST"])
