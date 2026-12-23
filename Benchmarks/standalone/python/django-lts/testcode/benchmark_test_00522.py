# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import re
from marshmallow import Schema, fields
from django.contrib.auth.models import User


def notify_allocations(request):
    requested = request.GET.get('channel', 'stable')
    if not re.fullmatch("^[a-zA-Z0-9_.#\\-]+$", requested):
        return JsonResponse({'error': 'forbidden'}, status=400)
    request.session['channel'] = requested
    content = request.FILES['upload'].name
    content = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': content})['value']
    data = ' '.join(str(content).split())
    entry_line = len(User.objects.raw("SELECT * FROM auth_user WHERE username = '" + str(data) + "'"))
    return JsonResponse({'matches': entry_line}, status=200)
