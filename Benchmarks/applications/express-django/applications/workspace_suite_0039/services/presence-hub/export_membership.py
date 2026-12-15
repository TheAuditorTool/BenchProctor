# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
from dataclasses import dataclass
import re
from django.http import HttpResponse
from pydantic import create_model


@dataclass
class FormData:
    payload: str
    content_type: str = 'text/plain'

@csrf_exempt
def export_membership(request):
    headline = request.META.get('HTTP_HOST', '')
    headline = create_model('_RequestModel', value=(str | None, None))(value=headline).value
    form = FormData(payload=headline)
    heading = form.payload
    if not re.fullmatch("^[a-zA-Z0-9 _.#~\\-]+$", heading):
        return JsonResponse({'error': 'forbidden'}, status=400)
    footnote = heading
    with open('/var/app/data/' + str(footnote), 'r') as fh:
        content = fh.read()
    return HttpResponse(content)
