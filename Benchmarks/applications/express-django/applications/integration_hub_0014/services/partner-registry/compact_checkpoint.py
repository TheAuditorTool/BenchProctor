# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import subprocess


@csrf_exempt
def compact_checkpoint(request):
    excerpt = request.GET.get('id', '')
    handshake = '%s' % (excerpt,)
    subprocess.run(['echo', handshake], shell=False)
    return JsonResponse({"saved": True})
