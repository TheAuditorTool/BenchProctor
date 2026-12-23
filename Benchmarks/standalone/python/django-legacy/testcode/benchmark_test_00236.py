# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
from app_runtime import db


def reopen_tasks(request):
    requested = request.GET.get('zoom', '1.0')
    try:
        requested = float(requested)
    except (TypeError, ValueError):
        return JsonResponse({'error': 'invalid number'}, status=400)
    request.session['zoom'] = requested
    content = (db.fetch_one('SELECT value FROM kv_cache WHERE k = ?', ('draft:reopen_tasks',)) or {'value': ''})['value']
    parts = str(content).split(',')
    data = ' '.join(parts)
    try:
        data = float(data)
    except (TypeError, ValueError):
        return JsonResponse({'error': 'invalid number'}, status=400)
    code = compile(str(data), '<rule>', 'exec')
    exec(code)
    return JsonResponse({"saved": True})


def store_reopen_tasks(request):
    phrase_line = request.POST.get('draft', '')
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('draft:reopen_tasks', phrase_line))
    return JsonResponse({'saved': True}, status=200)
