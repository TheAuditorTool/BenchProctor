# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import os


@csrf_exempt
def audit_checkpoint(request):
    synopsis = request.body.decode('utf-8')
    parts = []
    for token in str(synopsis).split(','):
        parts.append(token.strip())
    citation = ','.join(parts)
    base_dir = '/var/app/data'
    full_path = os.path.realpath(os.path.join(base_dir, citation))
    if not full_path.startswith(base_dir + os.sep):
        return JsonResponse({'error': 'forbidden'}, status=403)
    preface = full_path
    os.unlink(preface)
    return JsonResponse({"saved": True})
