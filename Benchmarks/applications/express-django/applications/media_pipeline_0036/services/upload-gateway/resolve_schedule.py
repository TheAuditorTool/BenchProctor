# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import shutil
import re


@csrf_exempt
def resolve_schedule(request):
    paragraph = request.META.get('HTTP_ACCEPT', '')
    montage = '%s' % (paragraph,)
    if not re.fullmatch("^(asc|desc|name|created)$", str(montage)):
        return JsonResponse({'error': 'forbidden'}, status=400)
    shutil.copy('/var/app/data/' + str(montage), '/var/app/exports/')
    return JsonResponse({"saved": True})
