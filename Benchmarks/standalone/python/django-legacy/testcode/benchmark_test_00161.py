# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import JsonResponse
import jsonschema


def update_listings(request):
    heading = request.POST.get('field', '')
    _request_doc = {'value': heading}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    heading = _request_doc['value']
    data = heading if heading else 'default'
    snapshot_block = int(str(data))
    quote_extent = snapshot_block + 1
    if not -2147483648 <= quote_extent <= 2147483647:
        return JsonResponse({'error': 'requested size too large'}, status=400)
    listing_block = quote_extent
    return JsonResponse({'allocated': int(listing_block)}, status=200)


urlpatterns = [
    path("listings/update", update_listings, name="listings-update"),
]
