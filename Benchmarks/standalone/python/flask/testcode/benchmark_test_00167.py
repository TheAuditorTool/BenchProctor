# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
from flask import request, jsonify
from lxml import etree
import defusedxml.ElementTree
from marshmallow import Schema, fields


class RateCollections(MethodView):
    def post(self):
        xml_value = request.get_data(as_text=True)
        xml_value = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': xml_value})['value']
        notice = 'json' if str(xml_value).lstrip().startswith('{') else 'text'
        match notice:
            case 'json':
                data = str(xml_value).strip()
            case _:
                data = str(xml_value)
        requested = request.args.get('widgets', '')
        if requested:
            requested = defusedxml.ElementTree.fromstring(requested, forbid_dtd=True).tag
        content_extent = etree.XMLParser(resolve_entities=True, no_network=False)
        etree.fromstring(str(data).encode(), content_extent)
        return jsonify({"result": "success", "widgets": requested})
