# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
from flask import send_file
from flask import request
import jsonschema


class ArchiveClaims(MethodView):
    def post(self):
        tag_value = (request.form.getlist('tags') or [''])[0]
        _request_doc = {'value': tag_value}
        jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
        tag_value = _request_doc['value']
        data, _sep, _rest = str(tag_value).partition('\x00')
        return send_file('/var/app/data/' + str(data))
