# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import csv
import jsonschema
import re
from app_runtime import db


def show_articles(request):
    notice = (db.fetch_one('SELECT value FROM kv_cache WHERE k = ?', ('draft:show_articles',)) or {'value': ''})['value']
    passage_item = str(notice).split(',')
    data = ' '.join(passage_item)
    requested = request.GET.get('page', '')
    if requested:
        try:
            jsonschema.validate(str(requested), {'type': 'string', 'pattern': "^[a-zA-Z0-9 _.#%]+\\Z"})
        except jsonschema.ValidationError:
            return JsonResponse({'error': 'invalid input'}, status=400)
        request.session['page'] = requested
    if not re.fullmatch("^(asc|desc|name|created)$", str(data)):
        return JsonResponse({'error': 'forbidden'}, status=400)
    with open('/var/app/exports/contacts.csv', 'a', newline='') as fh:
        csv.writer(fh).writerow([str(data), 'active'])
    return JsonResponse({"saved": True})


def store_show_articles(request):
    listing = request.POST.get('draft', '')
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('draft:show_articles', listing))
    return JsonResponse({'saved': True}, status=200)
