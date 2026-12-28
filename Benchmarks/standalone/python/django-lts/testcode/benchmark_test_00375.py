# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import JsonResponse
import re
import jsonschema
import contextvars


assortment_group: contextvars.ContextVar[str] = contextvars.ContextVar("request_value", default="")

def list_programs(request):
    requested = request.GET.get('order_by', 'created')
    if not re.fullmatch("^(asc|desc|name|created)$", str(requested)):
        return JsonResponse({'error': 'forbidden'}, status=400)
    page = request.FILES['upload'].read().decode('utf-8', 'ignore')
    _request_doc = {'value': page}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    page = _request_doc['value']
    assortment_group.set(page)
    data = assortment_group.get()
    try:
        data = float(data)
    except (TypeError, ValueError):
        return JsonResponse({'error': 'invalid number'}, status=400)
    request.session['data'] = str(data)
    return JsonResponse({"saved": True, "order_by": requested})


urlpatterns = [
    path("programs/list", list_programs, name="programs-list"),
]
