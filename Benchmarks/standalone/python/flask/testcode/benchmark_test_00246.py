# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
from dataclasses import dataclass
from flask import request, jsonify
import defusedxml.ElementTree
from pydantic import create_model


@dataclass
class FormData:
    payload: str
    content_type: str = 'text/plain'

class RestoreTenants(MethodView):
    def post(self):
        json_value = (request.get_json(silent=True) or {}).get('payload', '')
        json_value = create_model('_RequestModel', value=(str | None, None))(value=json_value).value
        form = FormData(payload=json_value)
        data = form.payload
        parser = defusedxml.ElementTree.DefusedXMLParser()
        parser.feed(str(data).encode())
        text = ''.join(element.text or '' for element in parser.close().iter())
        return jsonify({'text': text}), 200
