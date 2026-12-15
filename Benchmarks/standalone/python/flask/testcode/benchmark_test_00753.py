# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
import io
import defusedxml.ElementTree
from flask import request, jsonify
from pydantic import create_model


class ListProposals(MethodView):
    def post(self):
        json_value = (request.get_json(silent=True) or {}).get('payload', '')
        json_value = create_model('_RequestModel', value=(str | None, None))(value=json_value).value
        fields = {'value': json_value}
        data = fields.get('value', '')
        for _event, element in defusedxml.ElementTree.iterparse(io.BytesIO(str(data).encode()), events=('end',)):
            element.clear()
        return jsonify({"result": "success"})
