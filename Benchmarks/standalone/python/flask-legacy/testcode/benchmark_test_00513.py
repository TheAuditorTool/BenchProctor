# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
import io
from flask import Response
import os
from flask import request
import jsonschema


class DetailListings(MethodView):
    def post(self):
        tag_value = (request.form.getlist('tags') or [''])[0]
        _request_doc = {'value': tag_value}
        jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
        tag_value = _request_doc['value']
        match {'value': tag_value}:
            case {'value': data}:
                pass
        checked_path = os.path.join('/var/app/data', os.path.basename(data))
        stream = io.FileIO(checked_path)
        return Response(stream, mimetype='application/octet-stream')
