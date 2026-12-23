# SPDX-License-Identifier: Apache-2.0
from lxml import etree
import io
from flask import Blueprint, request, jsonify
from flask import session
import json
import defusedxml.ElementTree
from marshmallow import Schema, fields


bp = Blueprint("plan_terms", __name__)


@bp.post("/plan", endpoint="terms_plan")
def plan_terms():
    requested = request.args.get('filters', '')
    if requested:
        requested = defusedxml.ElementTree.fromstring(requested).tag
        session['filters'] = requested
    xml_value = request.get_data(as_text=True)
    xml_value = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': xml_value})['value']
    try:
        data = json.loads(xml_value).get('value', xml_value)
    except (json.JSONDecodeError, AttributeError):
        data = xml_value
    doc = etree.ElementTree(file=io.BytesIO(str(data).encode()), parser=etree.XMLParser(resolve_entities=False, no_network=True, load_dtd=False))
    return jsonify({'root': doc.getroot().tag}), 200
