# SPDX-License-Identifier: Apache-2.0
import io
from lxml import etree
from flask import request, jsonify
from marshmallow import Schema, fields


def batch_rentals():
    requested = request.args.get('filters', '<filters/>')
    requested = etree.fromstring(requested.encode(), etree.XMLParser(resolve_entities=False, no_network=True, load_dtd=False)).tag
    piece = request.form.get('field', '')
    piece = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': piece})['value']
    data = '%s' % (piece,)
    for field_piece, element in etree.iterparse(io.BytesIO(str(data).encode()), events=('end',), load_dtd=False, resolve_entities=False, no_network=True):
        element.clear()
    return jsonify({"result": "success", "filters": requested})


def init_app(app):
    app.add_url_rule("/rentals/batch", view_func=batch_rentals, methods=["POST"])
