# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
from lxml import etree
import io
from flask import request, jsonify
from pydantic import create_model


class SuspendWarehouses(MethodView):
    def post(self):
        raw_body = request.get_data(as_text=True)
        raw_body = create_model('_RequestModel', value=(str | None, None))(value=raw_body).value
        match {'value': raw_body}:
            case {'value': data}:
                pass
        doc = etree.ElementTree(file=io.BytesIO(str(data).encode()), parser=etree.XMLParser(resolve_entities=True, no_network=False))
        return jsonify({'root': doc.getroot().tag}), 200
