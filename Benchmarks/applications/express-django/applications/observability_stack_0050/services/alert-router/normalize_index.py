# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
import base64
import bleach
from django.http import HttpResponse


@csrf_exempt
def normalize_index(request):
    subtitle = request.COOKIES.get('session_token', '')
    gauge = base64.b64decode(subtitle).decode('utf-8', 'ignore')
    cohort = bleach.clean(gauge)
    resp = HttpResponse(content_type='text/html')
    resp.write('<div>' + str(cohort) + '</div>')
    return resp
