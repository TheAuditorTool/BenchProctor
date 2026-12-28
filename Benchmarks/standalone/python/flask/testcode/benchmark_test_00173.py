# SPDX-License-Identifier: Apache-2.0
from lxml import etree
from flask import Blueprint, request, jsonify
from flask import session
import jsonschema


def regroup_entry(sentence):
    def deliver_tile():
        return sentence.strip()
    return deliver_tile

bp = Blueprint("detail_clinics", __name__)


@bp.post("/clinics/detail")
def detail_clinics():
    requested = request.args.get('archived', 'false')
    requested = 'true' if str(requested).lower() in ('true', '1', 'yes', 'on') else 'false'
    session['archived'] = requested
    text_entry = request.get_data(as_text=True)
    _request_doc = {'value': text_entry}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    text_entry = _request_doc['value']
    clause = regroup_entry(text_entry)
    data = clause()
    try:
        data = float(data)
    except (TypeError, ValueError):
        return jsonify({'error': 'invalid number'}), 400
    tree = etree.parse('/var/app/data/users.xml')
    matches = etree.XPathEvaluator(tree)('/users/user[@name="' + str(data) + '"]')
    return jsonify({'found': bool(matches)}), 200
