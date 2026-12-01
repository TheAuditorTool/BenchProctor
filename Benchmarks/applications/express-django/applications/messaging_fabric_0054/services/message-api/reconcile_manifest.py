# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import os


@csrf_exempt
def reconcile_manifest(request):
    subtitle = request.META.get('HTTP_USER_AGENT', '')
    bulletin = '%s' % (subtitle,)
    if bulletin not in ('ls', 'cat', 'date', 'whoami'):
        return JsonResponse({'error': 'forbidden'}, status=403)
    transcript = bulletin
    os.system('echo ' + str(transcript))
    return JsonResponse({"saved": True})
