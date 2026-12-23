# SPDX-License-Identifier: Apache-2.0
from lxml import etree
import re
import jsonschema
from flask import Blueprint, request, jsonify
from flask import session
from pydantic import Field, ValidationError, create_model


bp = Blueprint("reopen_reviews", __name__)


@bp.post("/reopen", endpoint="reviews_reopen")
def reopen_reviews():
    heading = request.files['upload'].read().decode('utf-8', 'ignore')
    _request_doc = {'value': heading}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    heading = _request_doc['value']
    title_sheet = {'value': heading}
    data = title_sheet.get('value', '')
    requested = request.args.get('per_page', '25')
    try:
        create_model('_InputModel', value=(str, Field(pattern="^[a-zA-Z0-9 _.%~\\-]+$")))(value=str(requested))
    except ValidationError:
        return jsonify({'error': 'invalid input'}), 400
    session['per_page'] = requested
    if not re.fullmatch("^[a-zA-Z0-9 _.%~\\-]+$", data):
        return jsonify({'error': 'forbidden'}), 400
    tree = etree.parse('/var/app/data/users.xml')
    find_user = etree.XPath('/users/user[@name="' + str(data) + '"]')
    matches = find_user(tree)
    return jsonify({'found': bool(matches)}), 200
