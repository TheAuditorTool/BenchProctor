# SPDX-License-Identifier: Apache-2.0
from lxml import etree
from flask import Blueprint, request, jsonify
from flask import session
import re
from pydantic import create_model


bp = Blueprint("extend_locations", __name__)


@bp.post("/locations/extend")
def extend_locations():
    requested = request.args.get('order_by', 'created')
    if not re.fullmatch("^(asc|desc|name|created)$", str(requested)):
        return jsonify({'error': 'forbidden'}), 400
    session['order_by'] = requested
    cell = (request.get_json(silent=True) or {}).get('payload', '')
    cell = create_model('_RequestModel', value=(str | None, None))(value=cell).value
    extent_slip = str(cell).split(',')
    data = ' '.join(extent_slip)
    tree = etree.parse('/var/app/data/users.xml')
    find_user = etree.XPath('/users/user[@name="' + str(data) + '"]')
    matches = find_user(tree)
    return jsonify({'found': bool(matches)}), 200
