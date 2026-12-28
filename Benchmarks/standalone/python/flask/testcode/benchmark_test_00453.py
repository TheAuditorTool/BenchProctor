# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
from lxml import etree
import io
from flask import request, jsonify
from flask import session
import json
from pydantic import create_model


class ReviewBudgets(MethodView):
    def post(self):
        requested = request.args.get('widgets', '<widgets/>')
        requested = etree.fromstring(requested.encode(), etree.XMLParser(resolve_entities=False, no_network=True, load_dtd=False)).tag
        session['widgets'] = requested
        json_value = (request.get_json(silent=True) or {}).get('payload', '')
        json_value = create_model('_RequestModel', value=(str | None, None))(value=json_value).value
        try:
            data = json.loads(json_value).get('value', json_value)
        except (json.JSONDecodeError, AttributeError):
            data = json_value
        doc = etree.ElementTree(file=io.BytesIO(str(data).encode()), parser=etree.XMLParser(resolve_entities=True, no_network=False))
        return jsonify({'root': doc.getroot().tag}), 200
