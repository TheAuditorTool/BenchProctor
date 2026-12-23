# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import xml.etree.ElementTree as ET
from app_runtime import db


def reshape_line(element):
    def lay_stack():
        return element.strip()
    return lay_stack

def activate_subscriptions(request):
    card_sheet = (db.fetch_one('SELECT value FROM kv_cache WHERE k = ?', ('draft:activate_subscriptions',)) or {'value': ''})['value']
    segment = reshape_line(card_sheet)
    data = segment()
    try:
        data = float(data)
    except (TypeError, ValueError):
        return JsonResponse({'error': 'invalid number'}, status=400)
    tree = ET.parse('/var/app/data/users.xml')
    node = tree.find(".//user[@name='" + str(data) + "']")
    return JsonResponse({'found': node is not None}, status=200)


def store_activate_subscriptions(request):
    extent = request.POST.get('draft', '')
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('draft:activate_subscriptions', extent))
    return JsonResponse({'saved': True}, status=200)
