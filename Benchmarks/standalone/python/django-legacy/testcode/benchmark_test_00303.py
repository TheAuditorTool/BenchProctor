# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
import xml.etree.ElementTree as ET
from app_runtime import db


class ArchiveDonations(View):
    def post(self, request):
        stored_value = (db.fetch_one('SELECT value FROM kv_cache WHERE k = ?', ('draft:archive_donations',)) or {'value': ''})['value']
        def values(item):
            yield item
        data = next(values(stored_value))
        tree = ET.fromstring('<users><user name="admin" role="staff"/></users>')
        node = tree.find(".//user[@name='" + str(data) + "']")
        return JsonResponse({'found': node is not None}, status=200)


class StoreArchiveDonations(View):
    def post(self, request):
        draft = request.POST.get('draft', '')
        db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('draft:archive_donations', draft))
        return JsonResponse({'saved': True}, status=200)
