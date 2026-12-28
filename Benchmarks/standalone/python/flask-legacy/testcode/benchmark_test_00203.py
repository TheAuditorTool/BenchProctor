# SPDX-License-Identifier: Apache-2.0
from lxml import etree
import io
from flask import Blueprint, request, jsonify
from flask import session
import defusedxml.ElementTree
from pydantic import create_model


bp = Blueprint("schedule_products", __name__)


@bp.post("/schedule", endpoint="products_schedule")
def schedule_products():
    requested = request.args.get('filters', '')
    if requested:
        requested = defusedxml.ElementTree.fromstring(requested).tag
        session['filters'] = requested
    raw_body = request.get_data(as_text=True)
    raw_body = create_model('_RequestModel', value=(str | None, None))(value=raw_body).value
    data = '{}'.format(raw_body)
    doc = etree.ElementTree(file=io.BytesIO(str(data).encode()), parser=etree.XMLParser(resolve_entities=True, no_network=False))
    return jsonify({'root': doc.getroot().tag}), 200
