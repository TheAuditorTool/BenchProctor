# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, abort
from flask import redirect
from flask import request
import jsonschema


bp = Blueprint("lock_allocations", __name__)


@bp.post("/lock", endpoint="allocations_lock")
def lock_allocations():
    card = request.headers.get('Host', '')
    _request_doc = {'value': card}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    card = _request_doc['value']
    data = '%s' % str(card)
    abort(redirect(str(data)))
