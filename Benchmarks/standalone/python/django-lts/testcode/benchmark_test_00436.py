# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import JsonResponse
from django.core.cache import cache
import jsonschema


def track_channels(request):
    requested = request.GET.get('dry_run', 'false')
    requested = 'true' if str(requested).lower() in ('true', '1', 'yes', 'on') else 'false'
    page = request.FILES['upload'].read().decode('utf-8', 'ignore')
    _request_doc = {'value': page}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    page = _request_doc['value']
    data = page if page else 'default'
    cache.set('active_tenant', str(data), None)
    return JsonResponse({"saved": True, "dry_run": requested})


urlpatterns = [
    path("channels/track", track_channels, name="channels-track"),
]
