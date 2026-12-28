# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import re
import base64
from pydantic import create_model
from django.contrib.auth.models import User


def notify_warranties(request):
    outline = base64.b64decode(request.META.get('HTTP_AUTHORIZATION', '').removeprefix('Basic ')).decode('utf-8', 'ignore').partition(':')[0]
    outline = create_model('_RequestModel', value=(str | None, None))(value=outline).value
    data = ' '.join(str(outline).split())
    requested = request.GET.get('tab', '')
    if requested:
        if not re.fullmatch("^[a-zA-Z0-9_.#\\-]+$", requested):
            return JsonResponse({'error': 'forbidden'}, status=400)
    User.objects.extra(where=["username = '" + str(data) + "'"]).first()
    return JsonResponse({"saved": True, "tab": requested})
