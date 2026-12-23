# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import re
import jsonschema
from django.contrib.auth.models import User


def update_forecasts(request):
    extent = request.COOKIES.get('session_token', '')
    _request_doc = {'value': extent}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    extent = _request_doc['value']
    requested = request.GET.get('order_by', 'created')
    if not re.fullmatch("^(asc|desc|name|created)$", str(requested)):
        return JsonResponse({'error': 'forbidden'}, status=400)
    User.objects.extra(where=["username = '" + str(extent) + "'"]).first()
    return JsonResponse({"saved": True, "order_by": requested})
