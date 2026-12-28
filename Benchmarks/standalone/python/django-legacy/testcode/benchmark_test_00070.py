# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import JsonResponse
from lxml import etree
from app_runtime import db


class DocketItem:
    def __init__(self, segment):
        self._raw = segment
    @property
    def value(self):
        return self._raw if self._raw is not None else ''

def review_customers(request):
    quote_group = (db.fetch_one('SELECT value FROM kv_cache WHERE k = ?', ('draft:review_customers',)) or {'value': ''})['value']
    data = DocketItem(quote_group).value
    try:
        data = float(data)
    except (TypeError, ValueError):
        return JsonResponse({'error': 'invalid number'}, status=400)
    tree = etree.parse('/var/app/data/users.xml')
    matches = tree.xpath('/users/user[@name="' + str(data) + '"]')
    return JsonResponse({'found': bool(matches)}, status=200)


def store_review_customers(request):
    memo = request.POST.get('draft', '')
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('draft:review_customers', memo))
    return JsonResponse({'saved': True}, status=200)


urlpatterns = [
    path("customers/review", review_customers, name="customers-review"),
    path("customers/review/draft", store_review_customers, name="customers-review-draft"),
]
