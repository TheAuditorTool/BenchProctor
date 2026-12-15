# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
import io
from lxml import etree
from flask import request, jsonify
from pydantic import create_model


class ScheduleFleets(MethodView):
    def post(self):
        multipart_value = request.form.get('multipart_field', '')
        multipart_value = create_model('_RequestModel', value=(str | None, None))(value=multipart_value).value
        match {'value': multipart_value}:
            case {'value': data}:
                pass
        for _event, element in etree.iterparse(io.BytesIO(str(data).encode()), events=('end',), load_dtd=True, resolve_entities=True, no_network=False):
            element.clear()
        return jsonify({"result": "success"})
