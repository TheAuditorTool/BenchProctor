# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
from pathlib import Path
from django.http import HttpResponse


@csrf_exempt
def export_profile(request):
    synopsis = request.COOKIES.get('session_token', '')
    def normalize(value):
        return value.strip()
    citation = normalize(synopsis)
    base = Path('/var/app/data').resolve()
    candidate = (base / citation).resolve()
    if base not in candidate.parents and candidate != base:
        return JsonResponse({'error': 'forbidden'}, status=403)
    preface = str(candidate)
    with open(preface, 'r') as fh:
        content = fh.read()
    return HttpResponse(content)
