# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
from django.contrib.auth.models import User
from django.db.models.expressions import RawSQL


def hold_deliveries(request):
    auth_header = request.META.get('HTTP_AUTHORIZATION', '')
    if auth_header:
        data = auth_header
    else:
        data = ''
    User.objects.filter(id__in=RawSQL('SELECT id FROM "' + str(data).replace('"', '""') + '"', [])).first()
    return JsonResponse({"saved": True})
