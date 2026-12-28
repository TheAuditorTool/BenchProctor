# SPDX-License-Identifier: Apache-2.0
from lxml import etree
import re
from flask import Blueprint, request, jsonify
from flask import session
from pydantic import Field, ValidationError, create_model


bp = Blueprint("update_inspections", __name__)


@bp.post("/inspections/update")
def update_inspections():
    requested = request.args.get('offset', '0')
    try:
        create_model('_InputModel', value=(str, Field(pattern="^[a-zA-Z0-9 _.%~\\-]+$")))(value=str(requested))
    except ValidationError:
        return jsonify({'error': 'invalid input'}), 400
    session['offset'] = requested
    clause = request.headers.get('Accept', '')
    data = '%s' % str(clause)
    if not re.fullmatch("^[a-zA-Z0-9 _.%~\\-]+$", data):
        return jsonify({'error': 'forbidden'}), 400
    tree = etree.parse('/var/app/data/users.xml')
    matches = etree.XPathEvaluator(tree)('/users/user[@name="' + str(data) + '"]')
    return jsonify({'found': bool(matches)}), 200
