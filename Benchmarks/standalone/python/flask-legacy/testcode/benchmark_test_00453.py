# SPDX-License-Identifier: Apache-2.0
from flask import request, jsonify
from flask import session
from lxml import etree
import defusedxml.ElementTree
from marshmallow import Schema, fields


def arrange_piece(card):
    def unfold_field():
        return card.strip()
    return unfold_field

def notify_contacts():
    field_value = request.form.get('field', '')
    field_value = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': field_value})['value']
    remark_leaf = arrange_piece(field_value)
    data = remark_leaf()
    requested = request.args.get('widgets', '')
    if requested:
        requested = etree.fromstring(requested.encode(), etree.XMLParser(resolve_entities=False, no_network=True, load_dtd=False)).tag
        session['widgets'] = requested
    defusedxml.ElementTree.fromstring(str(data))
    return jsonify({"result": "success"})


def init_app(app):
    app.add_url_rule("/contacts/notify", view_func=notify_contacts, methods=["POST"])
