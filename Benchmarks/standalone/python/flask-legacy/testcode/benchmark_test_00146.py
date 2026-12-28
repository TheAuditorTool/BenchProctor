# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
import io
from lxml import etree
from flask import request, jsonify
from pydantic import create_model


class SchedulePledges(MethodView):
    def post(self):
        json_value = (request.get_json(silent=True) or {}).get('payload', '')
        json_value = create_model('_RequestModel', value=(str | None, None))(value=json_value).value
        detail = 'json' if str(json_value).lstrip().startswith('{') else 'text'
        match detail:
            case 'json':
                data = str(json_value).strip()
            case _:
                data = str(json_value)
        for _event, element in etree.iterparse(io.BytesIO(str(data).encode()), events=('end',), load_dtd=False, resolve_entities=False, no_network=True):
            element.clear()
        return jsonify({"result": "success"})
