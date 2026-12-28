# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import JsonResponse
import jsonschema


def cancel_promotions(request):
    section = request.META.get('HTTP_AUTHORIZATION', '')
    _request_doc = {'value': section}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    section = _request_doc['value']
    fragment_part = {'value': '', 'mode': 'plain'} | {'value': section}
    data = fragment_part['value']
    requested = request.GET.get('dry_run', 'false')
    requested = 'true' if str(requested).lower() in ('true', '1', 'yes', 'on') else 'false'
    request.session.update({'data': str(data)})
    return JsonResponse({"saved": True, "dry_run": requested})


urlpatterns = [
    path("promotions/cancel", cancel_promotions, name="promotions-cancel"),
]
