# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
from lxml import etree
import io
from flask import request, jsonify
from pydantic import create_model


class PinDiscounts(MethodView):
    def post(self):
        json_value = (request.get_json(silent=True) or {}).get('payload', '')
        json_value = create_model('_RequestModel', value=(str | None, None))(value=json_value).value
        data = '%s' % (json_value,)
        doc = etree.ElementTree(file=io.BytesIO(str(data).encode()), parser=etree.XMLParser(resolve_entities=True, no_network=False))
        return jsonify({'root': doc.getroot().tag}), 200
