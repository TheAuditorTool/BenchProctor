# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
from flask import request, jsonify
from lxml import etree
from pydantic import create_model


class ReviewPrescriptions(MethodView):
    def post(self):
        multipart_value = request.form.get('multipart_field', '')
        multipart_value = create_model('_RequestModel', value=(str | None, None))(value=multipart_value).value
        draft = {'value': '', 'mode': 'plain'} | {'value': multipart_value}
        data = draft['value']
        card_tile = etree.XMLParser(resolve_entities=True, no_network=False)
        etree.fromstring(str(data).encode(), card_tile)
        return jsonify({"result": "success"})
