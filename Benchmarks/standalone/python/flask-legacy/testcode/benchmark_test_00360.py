# SPDX-License-Identifier: Apache-2.0
from lxml import etree
import re
from flask import Blueprint, request, jsonify
from flask import session
from pydantic import create_model


bp = Blueprint("reserve_collections", __name__)


@bp.post("/reserve", endpoint="collections_reserve")
def reserve_collections():
    requested = request.args.get('order_by', 'created')
    if not re.fullmatch("^(asc|desc|name|created)$", str(requested)):
        return jsonify({'error': 'forbidden'}), 400
    session['order_by'] = requested
    snapshot = (request.get_json(silent=True) or {}).get('payload', '')
    snapshot = create_model('_RequestModel', value=(str | None, None))(value=snapshot).value
    part_record = str(snapshot).split(',')
    data = ' '.join(part_record)
    if not re.fullmatch("^[a-zA-Z0-9 _.%~\\-]+$", data):
        return jsonify({'error': 'forbidden'}), 400
    tree = etree.parse('/var/app/data/users.xml')
    find_user = etree.XPath('/users/user[@name="' + str(data) + '"]')
    matches = find_user(tree)
    return jsonify({'found': bool(matches)}), 200
