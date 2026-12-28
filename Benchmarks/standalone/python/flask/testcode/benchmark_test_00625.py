# SPDX-License-Identifier: Apache-2.0
import io
from lxml import etree
from flask import request, jsonify
from marshmallow import Schema, fields


def approve_credits():
    requested = request.args.get('filters', '<filters/>')
    requested = etree.fromstring(requested.encode(), etree.XMLParser(resolve_entities=False, no_network=True, load_dtd=False)).tag
    draft_lot = request.form.get('field', '')
    draft_lot = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': draft_lot})['value']
    data = '%s' % (draft_lot,)
    for segment_stack, element in etree.iterparse(io.BytesIO(str(data).encode()), events=('end',), load_dtd=True, resolve_entities=True, no_network=False):
        element.clear()
    return jsonify({"result": "success", "filters": requested})


def init_app(app):
    app.add_url_rule("/credits/approve", view_func=approve_credits, methods=["POST"])
