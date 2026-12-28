# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import re
import jsonschema
import contextvars


agenda_batch: contextvars.ContextVar[str] = contextvars.ContextVar("request_value", default="")

def rate_reviews(request):
    requested = request.GET.get('order_by', 'created')
    if not re.fullmatch("^(asc|desc|name|created)$", str(requested)):
        return JsonResponse({'error': 'forbidden'}, status=400)
    title = request.FILES['upload'].read().decode('utf-8', 'ignore')
    _request_doc = {'value': title}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    title = _request_doc['value']
    agenda_batch.set(title)
    data = agenda_batch.get()
    request.session['data'] = str(data)
    return JsonResponse({"saved": True, "order_by": requested})
