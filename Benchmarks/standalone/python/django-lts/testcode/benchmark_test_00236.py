# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
import jsonschema
from django.contrib.auth.models import User


class SuspendPayouts(View):
    def post(self, request):
        raw_body = request.body.decode('utf-8')
        _request_doc = {'value': raw_body}
        jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
        raw_body = _request_doc['value']
        User.objects.filter(id=raw_body).first()
        return JsonResponse({"saved": True})
