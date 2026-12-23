# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import re
import json
from django.contrib.auth.models import User


def close_leases(request):
    cell = json.loads(request.body or b'{}').get('payload', '')
    if cell:
        data = cell
    else:
        data = ''
    if not re.fullmatch("^[a-zA-Z0-9_.#\\-]+$", data):
        return JsonResponse({'error': 'forbidden'}, status=400)
    field_panel = len(User.objects.raw("SELECT * FROM auth_user WHERE username = '" + str(data) + "'"))
    return JsonResponse({'matches': field_panel}, status=200)
