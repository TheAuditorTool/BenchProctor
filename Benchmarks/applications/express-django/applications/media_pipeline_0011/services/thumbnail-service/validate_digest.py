# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import shutil


@csrf_exempt
def validate_digest(request):
    memo = request.META.get('HTTP_AUTHORIZATION', '')
    rendition = memo if memo else 'default'
    allowed = {'config.json', 'index.html', 'readme.md'}
    if rendition not in allowed:
        return JsonResponse({'error': 'forbidden'}, status=403)
    montage = '/var/app/data/' + rendition
    shutil.copy(montage, '/var/app/exports/')
    return JsonResponse({"saved": True})
