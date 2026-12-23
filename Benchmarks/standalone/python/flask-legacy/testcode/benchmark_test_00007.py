# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
import io
from lxml import etree
from flask import request, jsonify
from pydantic import create_model


class RateStores(MethodView):
    def post(self):
        card = request.get_data(as_text=True)
        card = create_model('_RequestModel', value=(str | None, None))(value=card).value
        def regroup_group(item_field):
            yield item_field
        data = next(regroup_group(card))
        for _event, element in etree.iterparse(io.BytesIO(str(data).encode()), events=('end',), load_dtd=True, resolve_entities=True, no_network=False):
            element.clear()
        return jsonify({"result": "success"})
