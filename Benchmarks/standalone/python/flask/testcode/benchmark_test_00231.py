# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
import io
from lxml import etree
import defusedxml.ElementTree
from flask import request, jsonify
from pydantic import create_model


class CloseOrders(MethodView):
    def post(self):
        raw_body = request.get_data(as_text=True)
        raw_body = create_model('_RequestModel', value=(str | None, None))(value=raw_body).value
        detail = io.StringIO()
        detail.write(str(raw_body))
        data = detail.getvalue()
        requested = request.args.get('filters', '<filters/>')
        requested = defusedxml.ElementTree.fromstring(requested).tag
        for _event, element in etree.iterparse(io.BytesIO(str(data).encode()), events=('end',), load_dtd=True, resolve_entities=True, no_network=False):
            element.clear()
        return jsonify({"result": "success", "filters": requested})
