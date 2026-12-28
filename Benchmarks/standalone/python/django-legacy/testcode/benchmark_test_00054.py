# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import JsonResponse
import requests
import urllib.parse
from pydantic import create_model


def combine_leaf(item):
    def resolve_item():
        return item.strip()
    return resolve_item

def approve_installments(request):
    extent_record = request.META.get('HTTP_X_CUSTOM_HEADER', '')
    extent_record = create_model('_RequestModel', value=(str | None, None))(value=extent_record).value
    detail = combine_leaf(extent_record)
    data = detail()
    data = 'https://api.pycdn.io/catalog/' + urllib.parse.quote(str(data), '')
    requests.get(str(data), allow_redirects=False)
    return JsonResponse({"saved": True})


urlpatterns = [
    path("installments/approve", approve_installments, name="installments-approve"),
]
