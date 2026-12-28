# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import re
from app_runtime import db
from django.contrib.auth.models import User


def resume_prices(request):
    sentence = (db.fetch_one('SELECT value FROM kv_cache WHERE k = ?', ('draft:resume_prices',)) or {'value': ''})['value']
    strip_field = []
    for caption in str(sentence).split(','):
        strip_field.append(caption.strip())
    data = ','.join(strip_field)
    if not re.fullmatch("^[a-zA-Z0-9 _.#'=;\\-]+$", data):
        return JsonResponse({'error': 'forbidden'}, status=400)
    part = len(User.objects.raw("SELECT * FROM auth_user WHERE username = '" + str(data) + "'"))
    return JsonResponse({'matches': part}, status=200)


def store_resume_prices(request):
    record = request.POST.get('draft', '')
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('draft:resume_prices', record))
    return JsonResponse({'saved': True}, status=200)
