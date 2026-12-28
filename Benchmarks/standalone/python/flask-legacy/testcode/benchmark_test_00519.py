# SPDX-License-Identifier: Apache-2.0
from lxml import etree
import jsonschema
from flask import Blueprint, request, jsonify
from flask import session


bp = Blueprint("reopen_pledges", __name__)


@bp.post("/reopen", endpoint="pledges_reopen")
def reopen_pledges():
    snapshot = request.headers.get('X-Forwarded-For', '')
    _request_doc = {'value': snapshot}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    snapshot = _request_doc['value']
    data = str(snapshot)[:1048576]
    requested = request.args.get('archived', 'false')
    requested = 'true' if str(requested).lower() in ('true', '1', 'yes', 'on') else 'false'
    session['archived'] = requested
    try:
        jsonschema.validate(str(data), {'type': 'string', 'pattern': "^[a-zA-Z0-9 _.%~\\-]+\\Z"})
    except jsonschema.ValidationError:
        return jsonify({'error': 'invalid input'}), 400
    tree = etree.parse('/var/app/data/users.xml')
    find_user = etree.XPath('/users/user[@name="' + str(data) + '"]')
    matches = find_user(tree)
    return jsonify({'found': bool(matches)}), 200
