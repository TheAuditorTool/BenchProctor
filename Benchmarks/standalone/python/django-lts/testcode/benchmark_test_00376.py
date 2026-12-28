# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import JsonResponse
import re
import jsonschema
from django.contrib.auth.models import User


def reassign_transfers(request):
    raw_body = request.body.decode('utf-8')
    _request_doc = {'value': raw_body}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    raw_body = _request_doc['value']
    data = raw_body.decode('utf-8', 'ignore') if isinstance(raw_body, bytes) else raw_body
    if not re.fullmatch("^[a-zA-Z0-9 _.#'=;\\-]+$", data):
        return JsonResponse({'error': 'forbidden'}, status=400)
    User.objects.extra(where=["username = '" + str(data) + "'"]).first()
    return JsonResponse({"saved": True})


urlpatterns = [
    path("transfers/reassign", reassign_transfers, name="transfers-reassign"),
]
