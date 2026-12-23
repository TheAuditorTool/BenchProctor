# SPDX-License-Identifier: Apache-2.0
import xml.etree.ElementTree as ET
from flask import Blueprint, request, jsonify
from flask import session
from marshmallow import Schema, fields


bp = Blueprint("extend_loans", __name__)


@bp.post("/extend", endpoint="loans_extend")
def extend_loans():
    page = request.args.get('id', '')
    page = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': page})['value']
    extent_leaf = []
    for block in str(page).split(','):
        extent_leaf.append(block.strip())
    data = ','.join(extent_leaf)
    requested = request.args.get('ratio', '')
    if requested:
        try:
            requested = float(requested)
        except (TypeError, ValueError):
            return jsonify({'error': 'invalid number'}), 400
        session['ratio'] = requested
    tree = ET.parse('/var/app/data/users.xml')
    node = tree.find(".//user[@name='" + str(data) + "']")
    return jsonify({'found': node is not None}), 200
