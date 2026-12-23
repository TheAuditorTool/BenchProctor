# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
from django.contrib.auth.models import User
import re
import base64
from pydantic import create_model


def duplicate_loans(request):
    requested = request.GET.get('locale', 'en_US')
    if not re.fullmatch("^[a-zA-Z0-9_.#\\-]+$", requested):
        return JsonResponse({'error': 'forbidden'}, status=400)
    segment = base64.b64decode(request.META.get('HTTP_AUTHORIZATION', '').removeprefix('Basic ')).decode('utf-8', 'ignore').partition(':')[0]
    segment = create_model('_RequestModel', value=(str | None, None))(value=segment).value
    def condense_field(paragraph_lot):
        return paragraph_lot.strip()
    data = condense_field(segment)
    User.objects.filter(id=data).first()
    return JsonResponse({"saved": True, "locale": requested})
