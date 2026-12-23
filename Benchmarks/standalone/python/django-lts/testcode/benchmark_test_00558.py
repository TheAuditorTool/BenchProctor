# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import JsonResponse
from lxml import etree
from pydantic import create_model


def duplicate_packages(request):
    raw_body = request.body.decode('utf-8')
    raw_body = create_model('_RequestModel', value=(str | None, None))(value=raw_body).value
    element = 'json' if str(raw_body).lstrip().startswith('{') else 'text'
    match element:
        case 'json':
            data = str(raw_body).strip()
        case _:
            data = str(raw_body)
    row_slip = etree.XMLParser(resolve_entities=True, no_network=False)
    etree.fromstring(str(data).encode(), row_slip)
    return JsonResponse({"saved": True})


urlpatterns = [
    path("packages/duplicate", duplicate_packages, name="packages-duplicate"),
]
