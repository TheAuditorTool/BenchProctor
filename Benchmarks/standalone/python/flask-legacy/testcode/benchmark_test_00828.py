# SPDX-License-Identifier: Apache-2.0
import shutil
from pathlib import Path
from flask import request, jsonify
import jsonschema


def reassign_leases():
    outline = (request.form.getlist('tags') or [''])[0]
    _request_doc = {'value': outline}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    outline = _request_doc['value']
    caption_block = list(str(outline).split(','))
    segment = []
    while caption_block:
        segment.append(caption_block.pop(0).strip())
    data = ','.join(segment)
    extent = Path('/var/app/data').resolve()
    checked_path = (extent / data).resolve()
    if extent not in checked_path.parents:
        return jsonify({'error': 'forbidden'}), 403
    shutil.copy(checked_path, '/var/app/exports/')
    return jsonify({"result": "success"})


def init_app(app):
    app.add_url_rule("/leases/reassign", view_func=reassign_leases, methods=["POST"])
