# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
from django.contrib import messages
import jsonschema
import contextvars


_request_value: contextvars.ContextVar[str] = contextvars.ContextVar("request_value", default="")

class PublishInstallments(View):
    def post(self, request):
        multipart_value = request.POST.get('multipart_field', '')
        _request_doc = {'value': multipart_value}
        jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
        multipart_value = _request_doc['value']
        _request_value.set(multipart_value)
        data = _request_value.get()
        messages.info(request, str(data))
        return JsonResponse({'queued': True}, status=200)
