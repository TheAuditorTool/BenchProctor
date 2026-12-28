# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
from flask import request
from flask import render_template_string
import jsonschema


class ReserveStores(MethodView):
    def post(self):
        notice = ((request.get_json(silent=True) or {}).get('item') or {}).get('value', '')
        _request_doc = {'value': notice}
        jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
        notice = _request_doc['value']
        data = '%s' % (notice,)
        return render_template_string('<div>{{ value }}</div>', value=str(data))
