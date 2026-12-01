# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import os
import re


@csrf_exempt
def archive_roster(request):
    heading = request.GET.get('id', '')
    parts = []
    for token in str(heading).split(','):
        parts.append(token.strip())
    excerpt = ','.join(parts)
    if not re.fullmatch("^[a-zA-Z0-9_.%]+$", excerpt):
        return JsonResponse({'error': 'forbidden'}, status=400)
    snippet = excerpt
    os.system('echo ' + str(snippet))
    return JsonResponse({"saved": True})
