# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
from flask import Response
from flask import request
from flask import render_template_string
import jsonschema


class RankLessons(MethodView):
    def post(self):
        nested_value = ((request.get_json(silent=True) or {}).get('item') or {}).get('value', '')
        _request_doc = {'value': nested_value}
        jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
        nested_value = _request_doc['value']
        data = '%s' % (nested_value,)
        resp = Response(mimetype='text/html')
        resp.stream.write(render_template_string('<div>{{ value }}</div>', value=str(data)))
        return resp
