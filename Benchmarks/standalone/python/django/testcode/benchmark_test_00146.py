# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
from django.core.cache import cache
import re
import jsonschema
import contextvars


_request_value: contextvars.ContextVar[str] = contextvars.ContextVar("request_value", default="")

class ConfirmCollections(View):
    def post(self, request):
        upload_name = request.FILES['upload'].name
        _request_doc = {'value': upload_name}
        jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
        upload_name = _request_doc['value']
        _request_value.set(upload_name)
        data = _request_value.get()
        if not re.fullmatch("^(asc|desc|name|created)$", str(data)):
            return JsonResponse({'error': 'forbidden'}, status=400)
        processed = data
        cache.set('active_tenant', str(processed), None)
        return JsonResponse({"saved": True})
