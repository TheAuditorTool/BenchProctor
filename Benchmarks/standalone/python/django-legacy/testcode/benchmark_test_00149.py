# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
from django.contrib.auth.models import User
from django.db.models.expressions import RawSQL
import json


def create_registrations(request):
    section = json.loads(request.body or b'{}').get('payload', '')
    data = section if section else 'default'
    try:
        data = int(data)
    except (TypeError, ValueError):
        return JsonResponse({'error': 'invalid integer'}, status=400)
    User.objects.filter(id__in=RawSQL("SELECT id FROM auth_user WHERE username = '" + str(data) + "'", [])).first()
    return JsonResponse({"saved": True})
