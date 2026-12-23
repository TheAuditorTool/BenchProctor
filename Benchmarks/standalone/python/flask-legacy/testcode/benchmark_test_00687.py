# SPDX-License-Identifier: Apache-2.0
import re
from flask import Blueprint, request, jsonify
import jsonschema


bp = Blueprint("review_projects", __name__)


@bp.post("/review", endpoint="projects_review")
def review_projects():
    upload_text = request.files['upload'].read().decode('utf-8', 'ignore')
    _request_doc = {'value': upload_text}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    upload_text = _request_doc['value']
    data = re.fullmatch(r'(.*)', str(upload_text), re.DOTALL).group(1)
    if not re.fullmatch("^[a-zA-Z0-9 _.%,;:/=\\t\\r\\n\\[\\]\\-]+$", data):
        return jsonify({'error': 'forbidden'}), 400
    with open('/var/log/app/audit.log', 'a') as audit:
        audit.write('user action: %s\n' % (data,))
    return jsonify({"result": "success"})
