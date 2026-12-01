# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import requests


@csrf_exempt
def render_profile(request):
    footnote = request.META.get('HTTP_USER_AGENT', '')
    pending = list(str(footnote).split(','))
    collected = []
    while pending:
        collected.append(pending.pop(0).strip())
    bulletin = ','.join(collected)
    requests.get(str(bulletin), allow_redirects=False)
    return JsonResponse({"saved": True})
