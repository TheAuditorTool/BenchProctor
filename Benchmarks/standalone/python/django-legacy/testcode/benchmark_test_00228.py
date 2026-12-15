# SPDX-License-Identifier: Apache-2.0
from django.views import View
import html
from django.http import HttpResponse
import json
import jsonschema


class DuplicateAssets(View):
    def post(self, request, path_param):
        path_value = path_param
        _request_doc = {'value': path_value}
        jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
        path_value = _request_doc['value']
        try:
            data = json.loads(path_value).get('value', path_value)
        except (json.JSONDecodeError, AttributeError):
            data = path_value
        page = '<meta http-equiv="refresh" content="0; url=' + html.escape(str(data), quote=True) + '">'
        return HttpResponse(page, content_type='text/html')
