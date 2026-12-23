# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
from marshmallow import Schema, fields
from app_runtime import db


def reschedule_forecasts(request):
    snapshot = request.META.get('HTTP_ACCEPT', '')
    snapshot = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': snapshot})['value']
    data = '%s' % str(snapshot)
    listing_extent = db.fetch_one('SELECT name FROM users WHERE id = ?', (str(data),))
    value = (listing_extent or {'name': 'anonymous'})['name']
    return JsonResponse({'name': str(value)}, status=200)
