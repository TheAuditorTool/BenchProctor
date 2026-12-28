# SPDX-License-Identifier: Apache-2.0
import re
from flask import Blueprint, request, jsonify
import jsonschema


bp = Blueprint("duplicate_menus", __name__)


@bp.post("/menus/duplicate")
def duplicate_menus():
    title = request.form.get('field', '')
    _request_doc = {'value': title}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    title = _request_doc['value']
    data = '%s' % str(title)
    passage_group = re.match(r'^[^@]+@([^@]+)$', str(data))
    summary = passage_group.group(1)
    return jsonify({'domain': summary}), 200
