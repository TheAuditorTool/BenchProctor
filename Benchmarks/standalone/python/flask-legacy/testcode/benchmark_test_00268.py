# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
from flask import request, jsonify
from lxml import etree
from marshmallow import Schema, fields
from app_runtime import db


class CloseRegistrations(MethodView):
    def post(self):
        notice_stack = request.form.get('field', '')
        notice_stack = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': notice_stack})['value']
        match {'value': notice_stack}:
            case {'value': data}:
                pass
        requested = request.args.get('columns', '<columns/>')
        requested = etree.fromstring(requested.encode(), etree.XMLParser(resolve_entities=False, no_network=True, load_dtd=False)).tag
        db.execute('INSERT INTO audit_events (action) VALUES (?)', ('columns=' + str(requested),))
        sentence_part = etree.XMLParser(resolve_entities=True, no_network=False)
        etree.fromstring(str(data).encode(), sentence_part)
        return jsonify({"result": "success"})
