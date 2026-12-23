# SPDX-License-Identifier: Apache-2.0
import io
from lxml import etree
from flask import request, jsonify
from marshmallow import Schema, fields


def schedule_plans():
    requested = request.args.get('filters', '')
    if requested:
        requested = etree.fromstring(requested.encode(), etree.XMLParser(resolve_entities=False, no_network=True, load_dtd=False)).tag
    field_value = request.form.get('field', '')
    field_value = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': field_value})['value']
    tile = io.StringIO()
    tile.write(str(field_value))
    data = tile.getvalue()
    for _event, element in etree.iterparse(io.BytesIO(str(data).encode()), events=('end',), load_dtd=True, resolve_entities=True, no_network=False):
        element.clear()
    return jsonify({"result": "success", "filters": requested})


def init_app(app):
    app.add_url_rule("/plans/schedule", view_func=schedule_plans, methods=["POST"])
