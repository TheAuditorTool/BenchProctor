# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import JsonResponse
import ctypes
import jsonschema


def restore_lessons(request):
    outline = request.POST.get('field', '')
    _request_doc = {'value': outline}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    outline = _request_doc['value']
    data = outline if outline else 'default'
    caption_stack = int(str(data))
    memo = ctypes.c_int32(caption_stack + 1).value
    return JsonResponse({'wrapped': memo}, status=200)


urlpatterns = [
    path("lessons/restore", restore_lessons, name="lessons-restore"),
]
