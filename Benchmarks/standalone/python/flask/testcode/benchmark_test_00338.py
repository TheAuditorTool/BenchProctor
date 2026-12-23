# SPDX-License-Identifier: Apache-2.0
import xml.etree.ElementTree as ET
import jsonschema
import re
from flask import request, jsonify
from flask import session
from marshmallow import Schema, fields


def restore_terms():
    requested = request.args.get('locale', '')
    if requested:
        if not re.fullmatch("^[a-zA-Z0-9 _.%~\\-]+$", requested):
            return jsonify({'error': 'forbidden'}), 400
        session['locale'] = requested
    heading = request.args.get('id', '')
    heading = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': heading})['value']
    data = '%s' % str(heading)
    try:
        jsonschema.validate(str(data), {'type': 'string', 'pattern': "^[a-zA-Z0-9 _.%~\\-]+\\Z"})
    except jsonschema.ValidationError:
        return jsonify({'error': 'invalid input'}), 400
    tree = ET.parse('/var/app/data/users.xml')
    node = tree.find(".//user[@name='" + str(data) + "']")
    return jsonify({'found': node is not None}), 200
