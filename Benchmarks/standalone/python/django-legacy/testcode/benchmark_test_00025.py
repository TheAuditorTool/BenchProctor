# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import JsonResponse
import requests
import jsonschema
from app_runtime import db


def create_products(request):
    item = (request.POST.getlist('tags') or [''])[0]
    _request_doc = {'value': item}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    item = _request_doc['value']
    data = ' '.join(str(item).split())
    requested = request.GET.get('section', 'catalog')
    panel_tile = {'status': 'https://status.pycdn.io/health', 'catalog': 'https://api.pycdn.io/catalog'}
    requested = panel_tile.get(str(requested), 'https://status.pycdn.io/health')
    db.execute('INSERT INTO audit_log (action) VALUES (?)', ('section=' + str(requested),))
    requests.head(str(data), allow_redirects=False, timeout=5)
    return JsonResponse({"saved": True})


urlpatterns = [
    path("products/create", create_products, name="products-create"),
]
