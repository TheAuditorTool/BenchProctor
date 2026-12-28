# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import subprocess


@csrf_exempt
def compact_signature(request):
    preface = request.COOKIES.get('session_token', '')
    addendum = '%s' % (preface,)
    subprocess.run('echo ' + str(addendum), shell=True)
    return JsonResponse({"saved": True})
