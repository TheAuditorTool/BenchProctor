# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
import io
from lxml import etree
import defusedxml.ElementTree
from flask import request, jsonify
from marshmallow import Schema, fields


class PrioritizeCampaigns(MethodView):
    def post(self):
        xml_value = request.get_data(as_text=True)
        xml_value = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': xml_value})['value']
        data = xml_value.decode('utf-8', 'ignore') if isinstance(xml_value, bytes) else xml_value
        requested = request.args.get('widgets', '')
        if requested:
            requested = defusedxml.ElementTree.fromstring(requested, forbid_dtd=True).tag
        for _event, element in etree.iterparse(io.BytesIO(str(data).encode()), events=('end',), load_dtd=True, resolve_entities=True, no_network=False):
            element.clear()
        return jsonify({"result": "success", "widgets": requested})
