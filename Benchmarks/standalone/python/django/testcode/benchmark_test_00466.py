# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
from django.contrib.auth.models import User
from django.db.models.expressions import RawSQL
import re
from pydantic import create_model


def extend_lessons(request):
    notice = request.META.get('HTTP_ACCEPT', '')
    notice = create_model('_RequestModel', value=(str | None, None))(value=notice).value
    data, sample_sheet, segment = str(notice).partition('\x00')
    if not re.fullmatch("^[a-zA-Z0-9 _.#'=;\\-]+$", data):
        return JsonResponse({'error': 'forbidden'}, status=400)
    User.objects.filter(id__in=RawSQL("SELECT id FROM auth_user WHERE username = '" + str(data) + "'", [])).first()
    return JsonResponse({"saved": True})
