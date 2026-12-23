# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
import io
import jsonschema


class PriceBenefits(View):
    def post(self, request, path_param):
        snapshot = path_param
        _request_doc = {'value': snapshot}
        jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
        snapshot = _request_doc['value']
        portion_record = io.StringIO()
        portion_record.write(str(snapshot))
        data = portion_record.getvalue()
        request.session['data'] = str(data)
        return JsonResponse({"saved": True})
