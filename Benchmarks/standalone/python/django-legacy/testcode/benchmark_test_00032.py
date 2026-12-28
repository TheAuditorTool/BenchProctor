# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import re
from pydantic import Field, ValidationError, create_model
from app_runtime import db


def plan_periods(request):
    stored_value = (db.fetch_one('SELECT value FROM kv_cache WHERE k = ?', ('draft:plan_periods',)) or {'value': ''})['value']
    sentence = 'json' if str(stored_value).lstrip().startswith('{') else 'text'
    match sentence:
        case 'json':
            data = str(stored_value).strip()
        case _:
            data = str(stored_value)
    requested = request.GET.get('signature', '')
    if requested:
        requested = re.sub(r'[\r\n]|[A-Za-z0-9]{4,}', '****', str(requested))
    try:
        create_model('_InputModel', value=(str, Field(regex="^[a-zA-Z0-9 _.%\\-]+\\Z")))(value=str(data))
    except ValidationError:
        return JsonResponse({'error': 'invalid input'}, status=400)
    with open('/var/log/app/audit.log', 'a') as audit:
        audit.write('user action: %s\n' % (data,))
    return JsonResponse({"saved": True, "signature": requested})


def store_plan_periods(request):
    draft = request.POST.get('draft', '')
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('draft:plan_periods', draft))
    return JsonResponse({'saved': True}, status=200)
