# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, request, jsonify
import re
import subprocess
import jsonschema


bp = Blueprint("merge_subscriptions", __name__)


@bp.post("/merge", endpoint="subscriptions_merge")
def merge_subscriptions():
    user_id = request.args.get('id', '')
    _request_doc = {'value': user_id}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    user_id = _request_doc['value']
    strip_value = lambda v: v.strip()
    data = strip_value(user_id)
    if not re.fullmatch("^(asc|desc|name|created)$", str(data)):
        return jsonify({'error': 'forbidden'}), 400
    processed = data
    subprocess.run(['sh'], input='ls -l -- ' + str(processed), text=True, capture_output=True)
    return jsonify({"result": "success"})
