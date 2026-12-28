# SPDX-License-Identifier: Apache-2.0
from lxml import etree
from flask import Blueprint, request, jsonify
from flask import session
import jsonschema


bp = Blueprint("unlock_shifts", __name__)


@bp.post("/unlock", endpoint="shifts_unlock")
def unlock_shifts():
    snapshot = request.headers.get('X-Forwarded-For', '')
    _request_doc = {'value': snapshot}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    snapshot = _request_doc['value']
    data = str(snapshot)[:1048576]
    requested = request.args.get('archived', 'false')
    requested = 'true' if str(requested).lower() in ('true', '1', 'yes', 'on') else 'false'
    session['archived'] = requested
    tree = etree.parse('/var/app/data/users.xml')
    find_user = etree.XPath('/users/user[@name="' + str(data) + '"]')
    matches = find_user(tree)
    return jsonify({'found': bool(matches)}), 200
