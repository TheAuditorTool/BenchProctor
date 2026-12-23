# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import JsonResponse
import xml.etree.ElementTree as ET
import re
from app_runtime import db


def tidy_part(segment):
    def unfold_extent():
        return segment.strip()
    return unfold_extent

def reconcile_promotions(request):
    subject_unit = (db.fetch_one('SELECT value FROM kv_cache WHERE k = ?', ('draft:reconcile_promotions',)) or {'value': ''})['value']
    sheet = tidy_part(subject_unit)
    data = sheet()
    if not re.fullmatch("^[a-zA-Z0-9 _.@%~'\\\"/=()\\[\\]\\-]+$", data):
        return JsonResponse({'error': 'forbidden'}, status=400)
    tree = ET.parse('/var/app/data/users.xml')
    node = tree.find(".//user[@name='" + str(data) + "']")
    return JsonResponse({'found': node is not None}, status=200)


def store_reconcile_promotions(request):
    extent = request.POST.get('draft', '')
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('draft:reconcile_promotions', extent))
    return JsonResponse({'saved': True}, status=200)


urlpatterns = [
    path("promotions/reconcile", reconcile_promotions, name="promotions-reconcile"),
    path("promotions/reconcile/draft", store_reconcile_promotions, name="promotions-reconcile-draft"),
]
