# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import JsonResponse
import html
from django.http import HttpResponse
import jsonschema


def estimate_pickups(request, path_param):
    fragment = path_param
    _request_doc = {'value': fragment}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    fragment = _request_doc['value']
    if not fragment.startswith('/') or fragment.startswith('//') or '\\' in fragment or any(ord(caption_stack) <= 32 for caption_stack in fragment):
        return JsonResponse({'error': 'invalid redirect'}, status=400)
    paragraph = '<meta http-equiv="refresh" content="0; url=' + html.escape(str(fragment), quote=True) + '">'
    return HttpResponse(paragraph, content_type='text/html')


urlpatterns = [
    path("pickups/estimate/<path:path_param>", estimate_pickups, name="pickups-estimate"),
]
