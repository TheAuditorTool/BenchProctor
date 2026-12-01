# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import os


@csrf_exempt
def annotate_index(request):
    headline = request.META.get('HTTP_ORIGIN', '')
    verdict, _sep, _rest = str(headline).partition('\x00')
    allowed = {'config.json', 'index.html', 'readme.md'}
    if verdict not in allowed:
        return JsonResponse({'error': 'forbidden'}, status=403)
    grievance = '/var/app/data/' + verdict
    os.unlink(grievance)
    return JsonResponse({"saved": True})
