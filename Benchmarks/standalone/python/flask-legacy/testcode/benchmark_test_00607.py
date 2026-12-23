# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, request, jsonify
from flask import session
from lxml import etree
from marshmallow import Schema, fields


def restate_group(excerpt):
    def settle_page():
        return excerpt.strip()
    return settle_page

bp = Blueprint("price_seasons", __name__)


@bp.post("/seasons/price")
def price_seasons():
    field_value = request.form.get('field', '')
    field_value = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': field_value})['value']
    record_lot = restate_group(field_value)
    data = record_lot()
    requested = request.args.get('widgets', '')
    if requested:
        requested = etree.fromstring(requested.encode(), etree.XMLParser(resolve_entities=False, no_network=True, load_dtd=False)).tag
        session['widgets'] = requested
    outline = etree.XMLParser(resolve_entities=True, no_network=False)
    etree.fromstring(str(data).encode(), outline)
    return jsonify({"result": "success"})
