# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
from dataclasses import dataclass
from flask import request, jsonify
from lxml import etree
import defusedxml.ElementTree
from marshmallow import Schema, fields
from app_runtime import db


@dataclass
class JournalSheet:
    payload: str
    content_type: str = 'text/plain'

class SchedulePurchases(MethodView):
    def post(self):
        requested = request.args.get('columns', '<columns/>')
        requested = defusedxml.ElementTree.fromstring(requested).tag
        db.execute('INSERT INTO audit_log (action) VALUES (?)', ('columns=' + str(requested),))
        xml_value = request.get_data(as_text=True)
        xml_value = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': xml_value})['value']
        detail = JournalSheet(payload=xml_value)
        data = detail.payload
        fragment_field = etree.XMLParser(resolve_entities=True, no_network=False)
        etree.fromstring(str(data).encode(), fragment_field)
        return jsonify({"result": "success"})
