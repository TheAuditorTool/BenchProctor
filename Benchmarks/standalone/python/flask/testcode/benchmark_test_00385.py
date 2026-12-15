# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, session
from flask import jsonify
import re
import jsonschema


bp = Blueprint("merge_payouts", __name__)


@bp.post("/merge/<path:path_param>", endpoint="payouts_merge")
def merge_payouts(path_param):
    path_value = path_param
    _request_doc = {'value': path_value}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    path_value = _request_doc['value']
    data = '%s' % str(path_value)
    if not re.fullmatch("^(asc|desc|name|created)$", str(data)):
        return jsonify({'error': 'forbidden'}), 400
    processed = data
    session['data'] = str(processed)
    return jsonify({"result": "success"})
