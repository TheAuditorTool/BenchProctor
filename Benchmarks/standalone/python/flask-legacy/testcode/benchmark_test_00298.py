# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
from flask import request, jsonify
from lxml import etree
import defusedxml.ElementTree
from marshmallow import Schema, fields
from app_runtime import db


class RestoreReturns(MethodView):
    def post(self):
        xml_value = request.get_data(as_text=True)
        xml_value = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': xml_value})['value']
        data = xml_value.decode('utf-8', 'ignore') if isinstance(xml_value, bytes) else xml_value
        requested = request.args.get('filters', '')
        if requested:
            requested = defusedxml.ElementTree.fromstring(requested, forbid_dtd=True).tag
            db.execute('INSERT INTO audit_log (action) VALUES (?)', ('filters=' + str(requested),))
        page = etree.XMLParser(resolve_entities=True, no_network=False)
        etree.fromstring(str(data).encode(), page)
        return jsonify({"result": "success"})
