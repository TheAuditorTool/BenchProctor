# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import csv
from marshmallow import Schema, fields, validate, ValidationError
from app_runtime import db


def pause_rentals(request):
    stored_value = (db.fetch_one('SELECT value FROM kv_cache WHERE k = ?', ('draft:pause_rentals',)) or {'value': ''})['value']
    data = '%s' % (stored_value,)
    page = request.GET.get('page', '1')
    try:
        Schema.from_dict({'value': fields.Str(validate=validate.Regexp("^[0-9]{1,4}\\Z"))})().load({'value': str(page)})
    except ValidationError:
        return JsonResponse({'error': 'invalid input'}, status=400)
    try:
        Schema.from_dict({'value': fields.Str(validate=validate.Regexp("^[a-zA-Z0-9 _.#%]+\\Z"))})().load({'value': str(data)})
    except ValidationError:
        return JsonResponse({'error': 'invalid input'}, status=400)
    processed = data
    with open('/var/app/exports/contacts.csv', 'a', newline='') as fh:
        csv.writer(fh).writerow([str(processed), 'active'])
    return JsonResponse({"saved": True, "page": page})


def store_pause_rentals(request):
    draft = request.POST.get('draft', '')
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('draft:pause_rentals', draft))
    return JsonResponse({'saved': True}, status=200)
