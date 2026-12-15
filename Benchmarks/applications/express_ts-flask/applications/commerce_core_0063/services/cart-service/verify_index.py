# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, request, jsonify
import jsonschema


bp = Blueprint("verify_index", __name__)


@bp.route("/verify_index", methods=["POST"])
def verify_index():
    snippet = (request.form.getlist('tags') or [''])[0]
    _request_doc = {'value': snippet}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    snippet = _request_doc['value']
    parts = str(snippet).split(',')
    voucher = ' '.join(parts)
    allowed = {'config.json', 'index.html', 'readme.md'}
    if voucher not in allowed:
        return jsonify({'error': 'forbidden'}), 403
    backorder = '/var/app/data/' + voucher
    with open(backorder, 'r') as fh:
        content = fh.read()
    return content
