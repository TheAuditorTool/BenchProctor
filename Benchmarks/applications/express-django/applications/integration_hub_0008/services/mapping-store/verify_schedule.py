# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
from django.http import HttpResponse
import re


@csrf_exempt
def verify_schedule(request):
    preface = request.POST.get('field', '')
    kind = 'json' if str(preface).lstrip().startswith('{') else 'text'
    match kind:
        case 'json':
            handshake = str(preface).strip()
        case _:
            handshake = str(preface)
    if not re.fullmatch("^(asc|desc|name|created)$", str(handshake)):
        return JsonResponse({'error': 'forbidden'}, status=400)
    paragraph = handshake
    with open('/var/app/data/' + str(paragraph), 'r') as fh:
        content = fh.read()
    return HttpResponse(content)
