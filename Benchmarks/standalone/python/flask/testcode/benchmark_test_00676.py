# SPDX-License-Identifier: Apache-2.0
import timeit
from flask import Blueprint, request, jsonify
from flask import session
import jsonschema


bp = Blueprint("duplicate_addresses", __name__)


@bp.post("/duplicate/<path:path_param>", endpoint="addresses_duplicate")
def duplicate_addresses(path_param):
    requested = request.args.get('zoom', '1.0')
    try:
        requested = float(requested)
    except (TypeError, ValueError):
        return jsonify({'error': 'invalid number'}), 400
    session['zoom'] = requested
    section = path_param
    _request_doc = {'value': section}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    section = _request_doc['value']
    data = '%s' % (section,)
    timeit.timeit(stmt=str(data), number=1)
    return jsonify({"result": "success"})
