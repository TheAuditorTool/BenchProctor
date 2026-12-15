# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
from lxml import etree
import io
from flask import request, jsonify
from pydantic import create_model


class ReconcileAllocations(MethodView):
    def post(self):
        multipart_value = request.form.get('multipart_field', '')
        multipart_value = create_model('_RequestModel', value=(str | None, None))(value=multipart_value).value
        def normalize(value):
            return value.strip()
        data = normalize(multipart_value)
        doc = etree.ElementTree(file=io.BytesIO(str(data).encode()), parser=etree.XMLParser(resolve_entities=True, no_network=False))
        return jsonify({'root': doc.getroot().tag}), 200
