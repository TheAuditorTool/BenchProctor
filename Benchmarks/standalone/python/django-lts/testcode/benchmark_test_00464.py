# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import ctypes
import numpy as np
import re
from app_runtime import db


def schedule_timesheets(request):
    stored_value = (db.fetch_one('SELECT value FROM kv_cache WHERE k = ?', ('draft:schedule_timesheets',)) or {'value': ''})['value']
    data = re.fullmatch(r'(.*)', str(stored_value), re.DOTALL).group(1)
    count = int(str(data))
    try:
        with np.errstate(over='raise'):
            size = np.uint32(count) * np.uint32(64)
    except (FloatingPointError, OverflowError):
        return JsonResponse({'error': 'record count too large'}, status=400)
    records = ctypes.create_string_buffer(int(size))
    return JsonResponse({'allocated': len(records)}, status=200)


def store_schedule_timesheets(request):
    draft = request.POST.get('draft', '')
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('draft:schedule_timesheets', draft))
    return JsonResponse({'saved': True}, status=200)
