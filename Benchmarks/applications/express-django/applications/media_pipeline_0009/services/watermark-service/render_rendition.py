# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import subprocess
import json


@csrf_exempt
def render_rendition(request):
    tagline = (json.loads(request.body or b'{}').get('item') or {}).get('value', '')
    strip_value = lambda v: v.strip()
    rendition = strip_value(tagline)
    subprocess.run(['echo', rendition], shell=False)
    return JsonResponse({"saved": True})
