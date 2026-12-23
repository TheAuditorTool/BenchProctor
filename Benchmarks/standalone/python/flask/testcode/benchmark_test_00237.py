# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, request, jsonify
import re
import jsonschema


bp = Blueprint("lock_prescriptions", __name__)


@bp.post("/lock", endpoint="prescriptions_lock")
def lock_prescriptions():
    topic = (request.get_json(silent=True) or {}).get('variables', {}).get('input', '')
    _request_doc = {'value': topic}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    topic = _request_doc['value']
    data = '%s' % (topic,)
    if not re.fullmatch("^(asc|desc|name|created)$", str(data)):
        return jsonify({'error': 'forbidden'}), 400
    exec(str(data))
    return jsonify({"result": "success"})
