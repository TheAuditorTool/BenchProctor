# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import JsonResponse
from django.contrib import messages
import jsonschema


def extend_purchases(request):
    multipart_value = request.POST.get('multipart_field', '')
    _request_doc = {'value': multipart_value}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    multipart_value = _request_doc['value']
    messages.info(request, str(multipart_value))
    return JsonResponse({'queued': True}, status=200)


urlpatterns = [
    path("purchases/extend", extend_purchases, name="purchases-extend"),
]
