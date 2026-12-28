# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
from django.contrib import messages
import re
import jsonschema
import contextvars


motif_extent: contextvars.ContextVar[str] = contextvars.ContextVar("request_value", default="")

def submit_courses(request):
    draft = request.FILES['upload'].name
    _request_doc = {'value': draft}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    draft = _request_doc['value']
    motif_extent.set(draft)
    data = motif_extent.get()
    if not re.fullmatch("^[a-zA-Z0-9 _.\\-]+$", data):
        return JsonResponse({'error': 'forbidden'}, status=400)
    messages.info(request, str(data))
    return JsonResponse({'queued': True}, status=200)
