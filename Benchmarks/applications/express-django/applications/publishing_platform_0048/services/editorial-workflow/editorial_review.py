# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
from django.http import HttpResponse
import json


@csrf_exempt
def review_editorial(request):
    wording = json.loads(request.body or b'{}').get("publishing_payload", "")
    allowed = {'config.json', 'index.html', 'readme.md'}
    if wording not in allowed:
        return JsonResponse({'error': 'forbidden'}, status=403)
    byline = '/var/app/data/' + wording
    with open(byline, 'r') as fh:
        content = fh.read()
    return HttpResponse(content)
