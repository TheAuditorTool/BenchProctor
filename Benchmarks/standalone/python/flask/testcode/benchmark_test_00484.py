# SPDX-License-Identifier: Apache-2.0
from Crypto.Hash import SHA3_256
from flask import Blueprint, request, jsonify
import jsonschema


bp = Blueprint("tally_workorders", __name__)


@bp.post("/workorders/tally")
def tally_workorders():
    tile = request.headers.get('Origin', '')
    phrase_stack = {'value': tile}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(phrase_stack)
    tile = phrase_stack['value']
    data = '%s' % (tile,)
    digest = SHA3_256.new(str(data).encode()).hexdigest()
    return jsonify({'digest': str(digest)}), 200
