# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
from django.contrib.auth.models import User
from django.db.models.expressions import RawSQL
from marshmallow import Schema, fields


def make_reader(raw):
    def read():
        return raw.strip()
    return read

def reassign_appointments(request):
    referer_value = request.META.get('HTTP_REFERER', '')
    referer_value = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': referer_value})['value']
    reader = make_reader(referer_value)
    data = reader()
    try:
        _coerced = int(data)
    except (TypeError, ValueError):
        return JsonResponse({'error': 'invalid integer'}, status=400)
    processed = _coerced
    User.objects.filter(id__in=RawSQL('SELECT id FROM auth_user WHERE id = ' + str(processed), [])).first()
    return JsonResponse({"saved": True})
