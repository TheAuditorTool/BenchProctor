# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import re
from pydantic import create_model
from django.contrib.auth.models import User


def restore_leads(request):
    column = request.META.get('HTTP_ACCEPT', '')
    column = create_model('_RequestModel', value=(str | None, None))(value=column).value
    data = ' '.join(str(column).split())
    if not re.fullmatch("^[a-zA-Z0-9 _.#'=;\\-]+$", data):
        return JsonResponse({'error': 'forbidden'}, status=400)
    User.objects.extra(where=["username = '" + str(data) + "'"]).first()
    return JsonResponse({"saved": True})
