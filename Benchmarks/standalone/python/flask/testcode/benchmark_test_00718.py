# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
from flask import request, jsonify
from lxml import etree
from pydantic import create_model


class ArchiveCoupons(MethodView):
    def post(self):
        json_value = (request.get_json(silent=True) or {}).get('payload', '')
        json_value = create_model('_RequestModel', value=(str | None, None))(value=json_value).value
        _parser = etree.XMLParser(resolve_entities=True, no_network=False)
        etree.fromstring(str(json_value).encode(), _parser)
        return jsonify({"result": "success"})
