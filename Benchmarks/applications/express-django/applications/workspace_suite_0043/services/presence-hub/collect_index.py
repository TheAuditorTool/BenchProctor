# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import re
from pathlib import Path


@csrf_exempt
def collect_index(request):
    note = request.META.get('HTTP_AUTHORIZATION', '')
    footnote = [item for item in [note, None] if item is not None][0]
    if not re.fullmatch("^(asc|desc|name|created)$", str(footnote)):
        return JsonResponse({'error': 'forbidden'}, status=400)
    Path('/var/app/data/' + str(footnote)).write_text('data')
    return JsonResponse({"saved": True})
