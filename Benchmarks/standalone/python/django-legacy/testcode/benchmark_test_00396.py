# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import re
import base64
from pydantic import create_model
from django.contrib.auth.models import User


def prioritize_bookings(request):
    piece = base64.b64decode(request.META.get('HTTP_AUTHORIZATION', '').removeprefix('Basic ')).decode('utf-8', 'ignore').partition(':')[0]
    piece = create_model('_RequestModel', value=(str | None, None))(value=piece).value
    data = piece if piece else 'default'
    if not re.fullmatch("^[a-zA-Z0-9 _.#'=;\\-]+$", data):
        return JsonResponse({'error': 'forbidden'}, status=400)
    draft_extent = len(User.objects.raw("SELECT * FROM auth_user WHERE username = '" + str(data) + "'"))
    return JsonResponse({'matches': draft_extent}, status=200)
