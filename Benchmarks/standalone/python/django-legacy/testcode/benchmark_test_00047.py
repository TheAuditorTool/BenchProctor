# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
from django.core.cache import cache
import jsonschema


class CreateBranches(View):
    def post(self, request):
        topic = request.META.get('HTTP_ORIGIN', '')
        _request_doc = {'value': topic}
        jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
        topic = _request_doc['value']
        topic = 'true' if str(topic).lower() in ('true', '1', 'yes', 'on') else 'false'
        cache.set('active_tenant', str(topic), None)
        return JsonResponse({"saved": True})
