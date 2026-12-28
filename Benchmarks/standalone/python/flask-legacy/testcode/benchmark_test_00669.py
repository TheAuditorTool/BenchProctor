# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
from lxml import etree
from flask import request, jsonify
import defusedxml.ElementTree
from marshmallow import Schema, fields
from app_runtime import db


class ApproveContacts(MethodView):
    def post(self):
        requested = request.args.get('columns', '<columns/>')
        requested = etree.fromstring(requested.encode(), etree.XMLParser(resolve_entities=False, no_network=True, load_dtd=False)).tag
        db.execute('INSERT INTO audit_log (action) VALUES (?)', ('columns=' + str(requested),))
        xml_value = request.get_data(as_text=True)
        xml_value = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': xml_value})['value']
        if xml_value:
            data = xml_value
        else:
            data = ''
        parser = defusedxml.ElementTree.DefusedXMLParser(forbid_dtd=True)
        parser.feed(str(data).encode())
        text = ''.join(element.text or '' for element in parser.close().iter())
        return jsonify({'text': text}), 200
