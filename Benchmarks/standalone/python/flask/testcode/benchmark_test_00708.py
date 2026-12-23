# SPDX-License-Identifier: Apache-2.0
import xml.etree.ElementTree as ET
from flask import Blueprint, request, jsonify
from flask import session
import re
from marshmallow import Schema, fields


bp = Blueprint("notify_locations", __name__)


@bp.post("/locations/notify")
def notify_locations():
    fragment = request.args.get('id', '')
    fragment = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': fragment})['value']
    excerpt_tile = []
    for heading in str(fragment).split(','):
        excerpt_tile.append(heading.strip())
    data = ','.join(excerpt_tile)
    requested = request.args.get('ratio', '')
    if requested:
        try:
            requested = float(requested)
        except (TypeError, ValueError):
            return jsonify({'error': 'invalid number'}), 400
        session['ratio'] = requested
    if not re.fullmatch("^(asc|desc|name|created)$", str(data)):
        return jsonify({'error': 'forbidden'}), 400
    tree = ET.parse('/var/app/data/users.xml')
    node = tree.find(".//user[@name='" + str(data) + "']")
    return jsonify({'found': node is not None}), 200
