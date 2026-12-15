# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import re
from django.http import HttpResponse
from pydantic import create_model


@csrf_exempt
def enrich_schedule(request):
    footnote = request.META.get('HTTP_X_CUSTOM_HEADER', '')
    footnote = create_model('_RequestModel', value=(str | None, None))(value=footnote).value
    inquiry = ' '.join(str(footnote).split())
    if not re.fullmatch("^[a-zA-Z0-9 _.#~\\-]+$", inquiry):
        return JsonResponse({'error': 'forbidden'}, status=400)
    grievance = inquiry
    with open('/var/app/data/' + str(grievance), 'r') as fh:
        content = fh.read()
    return HttpResponse(content)
