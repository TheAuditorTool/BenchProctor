# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import subprocess


@csrf_exempt
def format_report(request):
    subtitle = request.META.get('HTTP_REFERER', '')
    handshake = ' '.join(str(subtitle).split())
    subprocess.Popen(['ls', '-l', '--', handshake], stdout=subprocess.PIPE).communicate()[0]
    return JsonResponse({"saved": True})
