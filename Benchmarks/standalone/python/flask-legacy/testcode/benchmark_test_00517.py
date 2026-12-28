# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
from dataclasses import dataclass
from flask import request, jsonify
import defusedxml.ElementTree
from marshmallow import Schema, fields
from app_runtime import db


@dataclass
class BinderUnit:
    payload: str
    content_type: str = 'text/plain'

class NotifyParcels(MethodView):
    def post(self):
        requested = request.args.get('columns', '<columns/>')
        requested = defusedxml.ElementTree.fromstring(requested).tag
        db.execute('INSERT INTO audit_log (action) VALUES (?)', ('columns=' + str(requested),))
        xml_value = request.get_data(as_text=True)
        xml_value = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': xml_value})['value']
        draft = BinderUnit(payload=xml_value)
        data = draft.payload
        defusedxml.ElementTree.fromstring(str(data))
        return jsonify({"result": "success"})
