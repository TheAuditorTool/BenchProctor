# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
from urllib.parse import unquote
from pathlib import Path
from django.http import HttpResponse


@csrf_exempt
def resolve_header(request):
    paragraph = request.META.get('HTTP_REFERER', '')
    backorder = unquote(paragraph)
    base = Path('/var/app/data').resolve()
    candidate = (base / backorder).resolve()
    if base not in candidate.parents and candidate != base:
        return JsonResponse({'error': 'forbidden'}, status=403)
    voucher = str(candidate)
    with open(voucher, 'r') as fh:
        content = fh.read()
    return HttpResponse(content)
