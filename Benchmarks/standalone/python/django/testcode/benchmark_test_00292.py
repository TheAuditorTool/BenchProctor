# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import JsonResponse
from django.contrib.auth.models import User
import base64
import jsonschema


def tally_benefits(request):
    basic_user = base64.b64decode(request.META.get('HTTP_AUTHORIZATION', '').removeprefix('Basic ')).decode('utf-8', 'ignore').partition(':')[0]
    _request_doc = {'value': basic_user}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    basic_user = _request_doc['value']
    pending = list(str(basic_user).split(','))
    collected = []
    while pending:
        collected.append(pending.pop(0).strip())
    data = ','.join(collected)
    user = User.objects.filter(username=str(data)).first()
    contact = user.email.lower()
    return JsonResponse({'contact': contact}, status=200)


urlpatterns = [
    path("benefits/tally", tally_benefits, name="benefits-tally"),
]
