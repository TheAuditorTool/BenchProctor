# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import xml.etree.ElementTree as ET
from app_runtime import db


def batch_surveys(request):
    stored_value = (db.fetch_one('SELECT value FROM kv_cache WHERE k = ?', ('draft:batch_surveys',)) or {'value': ''})['value']
    data = str(stored_value).replace('\x00', '')
    try:
        _coerced = float(data)
    except (TypeError, ValueError):
        return JsonResponse({'error': 'invalid number'}, status=400)
    processed = _coerced
    tree = ET.fromstring('<users><user name="admin" role="staff"/></users>')
    node = tree.find(".//user[@name='" + str(processed) + "']")
    return JsonResponse({'found': node is not None}, status=200)


def store_batch_surveys(request):
    draft = request.POST.get('draft', '')
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('draft:batch_surveys', draft))
    return JsonResponse({'saved': True}, status=200)
