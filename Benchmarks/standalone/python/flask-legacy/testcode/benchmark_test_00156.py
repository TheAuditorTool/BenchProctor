# SPDX-License-Identifier: Apache-2.0
import xml.etree.ElementTree as ET
from flask import request, jsonify
from flask import session
from pydantic import Field, ValidationError, create_model


def detail_periods():
    requested = request.args.get('page', '1')
    try:
        create_model('_InputModel', value=(str, Field(regex="^[a-zA-Z0-9 _.%~\\-]+\\Z")))(value=str(requested))
    except ValidationError:
        return jsonify({'error': 'invalid input'}), 400
    session['page'] = requested
    piece = request.files['upload'].filename
    data = '{}'.format(piece)
    try:
        data = float(data)
    except (TypeError, ValueError):
        return jsonify({'error': 'invalid number'}), 400
    tree = ET.parse('/var/app/data/users.xml')
    node = tree.find(".//user[@name='" + str(data) + "']")
    return jsonify({'found': node is not None}), 200
