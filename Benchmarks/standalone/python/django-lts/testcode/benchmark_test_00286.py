# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import JsonResponse
import ctypes
import jsonschema


def update_carts(request):
    snapshot = request.META.get('HTTP_X_CUSTOM_HEADER', '')
    content_item = {'value': snapshot}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(content_item)
    snapshot = content_item['value']
    def regroup_line(quote):
        return quote.strip()
    data = regroup_line(snapshot)
    count = int(str(data))
    chunk = count * 64
    if not 0 <= chunk <= 4294967295:
        return JsonResponse({'error': 'record count too large'}, status=400)
    content = ctypes.create_string_buffer(chunk)
    return JsonResponse({'allocated': len(content)}, status=200)


urlpatterns = [
    path("carts/update", update_carts, name="carts-update"),
]
