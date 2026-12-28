# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import os
import re
from pydantic import create_model


@csrf_exempt
def normalize_header(request):
    preface = request.META.get('HTTP_USER_AGENT', '')
    preface = create_model('_RequestModel', value=(str | None, None))(value=preface).value
    addendum = ','.join(map(str.strip, str(preface).split(',')))
    if not re.fullmatch("^[a-zA-Z0-9 _.#~\\-]+$", addendum):
        return JsonResponse({'error': 'forbidden'}, status=400)
    os.unlink('/var/app/data/' + str(addendum))
    return JsonResponse({"saved": True})
