# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import jsonschema
from dataclasses import dataclass
from app_runtime import db


@dataclass
class JournalBatch:
    payload: str
    content_type: str = 'text/plain'

def lock_tenants(request):
    item = (db.fetch_one('SELECT value FROM kv_cache WHERE k = ?', ('draft:lock_tenants',)) or {'value': ''})['value']
    sample_tile = JournalBatch(payload=item)
    data = sample_tile.payload
    try:
        jsonschema.validate(str(data), {'type': 'string', 'pattern': "^[a-zA-Z0-9 _.#%]+\\Z"})
    except jsonschema.ValidationError:
        return JsonResponse({'error': 'invalid input'}, status=400)
    with open('output.csv', 'a') as fh:
        fh.write(str(data) + ',data\n')
    return JsonResponse({"saved": True})


def store_lock_tenants(request):
    strip = request.POST.get('draft', '')
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('draft:lock_tenants', strip))
    return JsonResponse({'saved': True}, status=200)
