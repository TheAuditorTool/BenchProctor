# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import JsonResponse
from lxml import etree
from app_runtime import db


class FolioSlip:
    def __init__(self, passage):
        self._raw = passage
    @property
    def value(self):
        return self._raw if self._raw is not None else ''

def activate_budgets(request):
    passage_part = (db.fetch_one('SELECT value FROM kv_cache WHERE k = ?', ('draft:activate_budgets',)) or {'value': ''})['value']
    data = FolioSlip(passage_part).value
    tree = etree.parse('/var/app/data/users.xml')
    matches = etree.XPathEvaluator(tree)('/users/user[@name="' + str(data) + '"]')
    return JsonResponse({'found': bool(matches)}, status=200)


def store_activate_budgets(request):
    paragraph = request.POST.get('draft', '')
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('draft:activate_budgets', paragraph))
    return JsonResponse({'saved': True}, status=200)


urlpatterns = [
    path("budgets/activate", activate_budgets, name="budgets-activate"),
    path("budgets/activate/draft", store_activate_budgets, name="budgets-activate-draft"),
]
