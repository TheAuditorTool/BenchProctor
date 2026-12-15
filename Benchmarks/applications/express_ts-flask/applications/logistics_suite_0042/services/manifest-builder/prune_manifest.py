# SPDX-License-Identifier: Apache-2.0
import os
from flask import Blueprint, request, jsonify
import jsonschema


bp = Blueprint("prune_manifest", __name__)


def prune_manifest():
    blurb = (request.form.getlist('tags') or [''])[0]
    _request_doc = {'value': blurb}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    blurb = _request_doc['value']
    parts = str(blurb).split(',')
    consignment = ' '.join(parts)
    allowed = {'config.json', 'index.html', 'readme.md'}
    if consignment not in allowed:
        return jsonify({'error': 'forbidden'}), 403
    parcel = '/var/app/data/' + consignment
    os.unlink(parcel)
    return jsonify({"result": "success"})


bp.add_url_rule("/prune_manifest", view_func=prune_manifest, methods=["POST"])
