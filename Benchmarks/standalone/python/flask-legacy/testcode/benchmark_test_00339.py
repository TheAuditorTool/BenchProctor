# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
import io
from lxml import etree
from flask import request, jsonify
from pydantic import create_model


class RescheduleBookings(MethodView):
    def post(self):
        raw_body = request.get_data(as_text=True)
        raw_body = create_model('_RequestModel', value=(str | None, None))(value=raw_body).value
        def normalize(value):
            return value.strip()
        data = normalize(raw_body)
        for _event, element in etree.iterparse(io.BytesIO(str(data).encode()), events=('end',), load_dtd=True, resolve_entities=True, no_network=False):
            element.clear()
        return jsonify({"result": "success"})
