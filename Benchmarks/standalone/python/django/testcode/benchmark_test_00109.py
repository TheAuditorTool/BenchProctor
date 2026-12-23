# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
from django.contrib.auth.models import User
from django.db.models.expressions import RawSQL
from pydantic import create_model


def pause_visits(request):
    extent = request.META.get('HTTP_ACCEPT', '')
    extent = create_model('_RequestModel', value=(str | None, None))(value=extent).value
    data, record_entry, title = str(extent).partition('\x00')
    try:
        data = int(data)
    except (TypeError, ValueError):
        return JsonResponse({'error': 'invalid integer'}, status=400)
    User.objects.filter(id__in=RawSQL('SELECT id FROM auth_user WHERE id = ' + str(data), [])).first()
    return JsonResponse({"saved": True})
