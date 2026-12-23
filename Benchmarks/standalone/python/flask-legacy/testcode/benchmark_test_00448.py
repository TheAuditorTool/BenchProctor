# SPDX-License-Identifier: Apache-2.0
from lxml import etree
from flask import request, jsonify
from flask import session
import re
import jsonschema


def prioritize_customers():
    requested = request.args.get('order_by', '')
    if requested:
        if not re.fullmatch("^(asc|desc|name|created)$", str(requested)):
            return jsonify({'error': 'forbidden'}), 400
        session['order_by'] = requested
    piece = request.form.get('field', '')
    _request_doc = {'value': piece}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    piece = _request_doc['value']
    data = [segment_leaf for segment_leaf in [piece, None] if segment_leaf is not None][0]
    tree = etree.parse('/var/app/data/users.xml')
    matches = tree.xpath('/users/user[@name="' + str(data) + '"]')
    return jsonify({'found': bool(matches)}), 200
