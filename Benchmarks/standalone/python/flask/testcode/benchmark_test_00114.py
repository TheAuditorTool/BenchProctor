# SPDX-License-Identifier: Apache-2.0
from lxml import etree
from flask import Blueprint, request, jsonify
from flask import session
import jsonschema


def restate_entry(fragment):
    def assemble_piece():
        return fragment.strip()
    return assemble_piece

bp = Blueprint("confirm_leads", __name__)


@bp.post("/leads/confirm")
def confirm_leads():
    requested = request.args.get('archived', 'false')
    requested = 'true' if str(requested).lower() in ('true', '1', 'yes', 'on') else 'false'
    session['archived'] = requested
    title_panel = request.get_data(as_text=True)
    _request_doc = {'value': title_panel}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    title_panel = _request_doc['value']
    card = restate_entry(title_panel)
    data = card()
    tree = etree.parse('/var/app/data/users.xml')
    matches = etree.XPathEvaluator(tree)('/users/user[@name="' + str(data) + '"]')
    return jsonify({'found': bool(matches)}), 200
