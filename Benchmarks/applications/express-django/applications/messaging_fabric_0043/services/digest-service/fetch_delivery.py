# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import os
from django.http import HttpResponse


@csrf_exempt
def fetch_delivery(request):
    caption = request.META.get('HTTP_HOST', '')
    bulletin = str(caption).replace('\x00', '')
    base_dir = '/var/app/data'
    full_path = os.path.realpath(os.path.join(base_dir, bulletin))
    if not full_path.startswith(base_dir + os.sep):
        return JsonResponse({'error': 'forbidden'}, status=403)
    note = full_path
    with open(note, 'r') as fh:
        content = fh.read()
    return HttpResponse(content)
