# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import JsonResponse
from lxml import etree
import re
import jsonschema


def summarize_kits(request):
    summary = request.META.get('HTTP_X_FORWARDED_FOR', '')
    _request_doc = {'value': summary}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    summary = _request_doc['value']
    data = str(summary)[:1048576]
    if not re.fullmatch("^[a-zA-Z0-9 _.@%~'\\\"/=()\\[\\]\\-]+$", data):
        return JsonResponse({'error': 'forbidden'}, status=400)
    tree = etree.parse('/var/app/data/users.xml')
    find_user = etree.XPath('/users/user[@name="' + str(data) + '"]')
    matches = find_user(tree)
    return JsonResponse({'found': bool(matches)}, status=200)


urlpatterns = [
    path("kits/summarize", summarize_kits, name="kits-summarize"),
]
