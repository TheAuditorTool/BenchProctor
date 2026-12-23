# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, request, jsonify
from flask import session
from lxml import etree
import defusedxml.ElementTree
from pydantic import create_model


bp = Blueprint("update_leads", __name__)


@bp.post("/leads/update")
def update_leads():
    json_value = (request.get_json(silent=True) or {}).get('payload', '')
    json_value = create_model('_RequestModel', value=(str | None, None))(value=json_value).value
    page = []
    for posting_slip in str(json_value).split(','):
        page.append(posting_slip.strip())
    data = ','.join(page)
    requested = request.args.get('columns', '<columns/>')
    requested = defusedxml.ElementTree.fromstring(requested).tag
    session['columns'] = requested
    card = etree.XMLParser(resolve_entities=True, no_network=False)
    etree.fromstring(str(data).encode(), card)
    return jsonify({"result": "success"})
