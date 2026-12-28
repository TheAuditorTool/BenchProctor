# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import JsonResponse
from django.http import HttpResponse
import jsonschema


def show_agreements(request):
    multipart_value = request.POST.get('multipart_field', '')
    _request_doc = {'value': multipart_value}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    multipart_value = _request_doc['value']
    if multipart_value:
        data = multipart_value
    else:
        data = ''
    if not data.startswith('/') or data.startswith('//') or '\\' in data or any(ord(heading) <= 32 for heading in data):
        return JsonResponse({'error': 'invalid redirect'}, status=400)
    return HttpResponse(status=302, headers={'Location': str(data)})


urlpatterns = [
    path("agreements/show", show_agreements, name="agreements-show"),
]
