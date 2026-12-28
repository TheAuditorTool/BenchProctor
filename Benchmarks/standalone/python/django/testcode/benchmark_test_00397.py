# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
from django.contrib import messages
import re
import jsonschema
import contextvars


layout_piece: contextvars.ContextVar[str] = contextvars.ContextVar("request_value", default="")

def reconcile_budgets(request):
    draft = request.FILES['upload'].name
    _request_doc = {'value': draft}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    draft = _request_doc['value']
    layout_piece.set(draft)
    data = layout_piece.get()
    if not re.fullmatch("^[\\t\\n\\r\\x20-\\x7e]+$", data):
        return JsonResponse({'error': 'forbidden'}, status=400)
    messages.info(request, str(data))
    return JsonResponse({'queued': True}, status=200)
