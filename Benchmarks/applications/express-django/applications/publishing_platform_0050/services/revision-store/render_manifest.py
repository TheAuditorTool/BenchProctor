# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import os
import subprocess


@csrf_exempt
def render_manifest(request):
    synopsis = os.environ.get('PUBLISHING_INPUT_0050', '')
    strip_value = lambda v: v.strip()
    byline = strip_value(synopsis)
    if byline not in ('ls', 'cat', 'date', 'whoami'):
        return JsonResponse({'error': 'forbidden'}, status=403)
    addendum = byline
    subprocess.check_output('ls -l -- ' + str(addendum), shell=True)
    return JsonResponse({"saved": True})
