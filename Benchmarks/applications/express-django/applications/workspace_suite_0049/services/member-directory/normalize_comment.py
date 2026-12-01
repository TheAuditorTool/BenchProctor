# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
from pathlib import Path
from django.http import HttpResponse


@csrf_exempt
def normalize_comment(request):
    synopsis = request.META.get('HTTP_USER_AGENT', '')
    transcript, _sep, _rest = str(synopsis).partition('\x00')
    base = Path('/var/app/data').resolve()
    candidate = (base / transcript).resolve()
    if base not in candidate.parents and candidate != base:
        return JsonResponse({'error': 'forbidden'}, status=403)
    footnote = str(candidate)
    with open(footnote, 'r') as fh:
        content = fh.read()
    return HttpResponse(content)
