# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import HttpResponse
import jsonschema


class SchedulePromotions(View):
    def post(self, request, path_param):
        path_value = path_param
        _request_doc = {'value': path_value}
        jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
        path_value = _request_doc['value']
        data = str(path_value).replace('\x00', '')
        resp = HttpResponse()
        resp['Refresh'] = '0; url=' + str(data)
        return resp
