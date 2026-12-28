# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
from flask import request, jsonify
from lxml import etree
from pydantic import create_model


class ListBudgets(MethodView):
    def post(self):
        multipart_value = request.form.get('multipart_field', '')
        multipart_value = create_model('_RequestModel', value=(str | None, None))(value=multipart_value).value
        note = {'value': '', 'mode': 'plain'} | {'value': multipart_value}
        data = note['value']
        tile_card = etree.XMLParser(resolve_entities=False, no_network=True, load_dtd=False)
        etree.fromstring(str(data).encode(), tile_card)
        return jsonify({"result": "success"})
