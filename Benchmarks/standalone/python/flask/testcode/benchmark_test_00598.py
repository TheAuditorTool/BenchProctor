# SPDX-License-Identifier: Apache-2.0
from lxml import etree
import jsonschema
from flask import Blueprint, request, jsonify
from flask import session
from pydantic import Field, ValidationError, create_model


bp = Blueprint("finalize_ratings", __name__)


@bp.post("/finalize", endpoint="ratings_finalize")
def finalize_ratings():
    detail = request.files['upload'].read().decode('utf-8', 'ignore')
    _request_doc = {'value': detail}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    detail = _request_doc['value']
    tile_leaf = {'value': detail}
    data = tile_leaf.get('value', '')
    requested = request.args.get('per_page', '25')
    try:
        create_model('_InputModel', value=(str, Field(pattern="^[a-zA-Z0-9 _.%~\\-]+$")))(value=str(requested))
    except ValidationError:
        return jsonify({'error': 'invalid input'}), 400
    session['per_page'] = requested
    tree = etree.parse('/var/app/data/users.xml')
    find_user = etree.XPath('/users/user[@name="' + str(data) + '"]')
    matches = find_user(tree)
    return jsonify({'found': bool(matches)}), 200
