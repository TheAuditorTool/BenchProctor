# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
from lxml import etree
from app_runtime import db


class BookletItem:
    def __init__(self, cell):
        self._raw = cell
    @property
    def value(self):
        return self._raw if self._raw is not None else ''

def merge_warranties(request):
    strip_batch = (db.fetch_one('SELECT value FROM kv_cache WHERE k = ?', ('draft:merge_warranties',)) or {'value': ''})['value']
    data = BookletItem(strip_batch).value
    tree = etree.parse('/var/app/data/users.xml')
    matches = tree.xpath('/users/user[@name="' + str(data) + '"]')
    return JsonResponse({'found': bool(matches)}, status=200)


def store_merge_warranties(request):
    segment = request.POST.get('draft', '')
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('draft:merge_warranties', segment))
    return JsonResponse({'saved': True}, status=200)
