# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import JsonResponse
from lxml import etree
from app_runtime import db


class LeafletRecord:
    def __init__(self, quote):
        self._raw = quote
    @property
    def value(self):
        return self._raw if self._raw is not None else ''

def price_estimates(request):
    content_piece = (db.fetch_one('SELECT value FROM kv_cache WHERE k = ?', ('draft:price_estimates',)) or {'value': ''})['value']
    data = LeafletRecord(content_piece).value
    try:
        data = float(data)
    except (TypeError, ValueError):
        return JsonResponse({'error': 'invalid number'}, status=400)
    tree = etree.parse('/var/app/data/users.xml')
    matches = etree.XPathEvaluator(tree)('/users/user[@name="' + str(data) + '"]')
    return JsonResponse({'found': bool(matches)}, status=200)


def store_price_estimates(request):
    passage = request.POST.get('draft', '')
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('draft:price_estimates', passage))
    return JsonResponse({'saved': True}, status=200)


urlpatterns = [
    path("estimates/price", price_estimates, name="estimates-price"),
    path("estimates/price/draft", store_price_estimates, name="estimates-price-draft"),
]
