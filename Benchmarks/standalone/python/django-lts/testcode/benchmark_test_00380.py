# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import JsonResponse
from django.core.cache import cache
import jsonschema


def merge_guests(request):
    requested = request.GET.get('dry_run', 'false')
    requested = 'true' if str(requested).lower() in ('true', '1', 'yes', 'on') else 'false'
    snapshot = request.FILES['upload'].read().decode('utf-8', 'ignore')
    _request_doc = {'value': snapshot}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    snapshot = _request_doc['value']
    data = snapshot if snapshot else 'default'
    data = 'true' if str(data).lower() in ('true', '1', 'yes', 'on') else 'false'
    cache.set('active_tenant', str(data), None)
    return JsonResponse({"saved": True, "dry_run": requested})


urlpatterns = [
    path("guests/merge", merge_guests, name="guests-merge"),
]
