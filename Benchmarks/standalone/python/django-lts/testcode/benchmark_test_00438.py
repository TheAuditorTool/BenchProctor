# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import JsonResponse
from lxml import etree
import jsonschema


def track_locations(request):
    entry = request.FILES['upload'].read().decode('utf-8', 'ignore')
    chunk_leaf = {'value': entry}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(chunk_leaf)
    entry = chunk_leaf['value']
    def derive_field(strip):
        yield strip
    data = next(derive_field(entry))
    try:
        data = float(data)
    except (TypeError, ValueError):
        return JsonResponse({'error': 'invalid number'}, status=400)
    tree = etree.parse('/var/app/data/users.xml')
    find_user = etree.XPath('/users/user[@name="' + str(data) + '"]')
    matches = find_user(tree)
    return JsonResponse({'found': bool(matches)}, status=200)


urlpatterns = [
    path("locations/track", track_locations, name="locations-track"),
]
