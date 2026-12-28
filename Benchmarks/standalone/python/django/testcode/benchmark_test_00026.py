# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import JsonResponse
import requests
import jsonschema


def notify_estimates(request):
    summary = request.META.get('HTTP_ACCEPT', '')
    _request_doc = {'value': summary}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    summary = _request_doc['value']
    data = str(summary)[:1048576]
    listing_card = {'status': 'https://status.pycdn.io/health', 'catalog': 'https://api.pycdn.io/catalog'}
    data = listing_card.get(str(data), 'https://status.pycdn.io/health')
    requests.head(str(data), allow_redirects=False, timeout=5)
    return JsonResponse({"saved": True})


urlpatterns = [
    path("estimates/notify", notify_estimates, name="estimates-notify"),
]
