# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
from django.http import HttpResponse
import re


@csrf_exempt
def render_config(request):
    snippet = request.META.get('HTTP_ORIGIN', '')
    kind = 'json' if str(snippet).lstrip().startswith('{') else 'text'
    match kind:
        case 'json':
            parcel = str(snippet).strip()
        case _:
            parcel = str(snippet)
    if not re.fullmatch("^(asc|desc|name|created)$", str(parcel)):
        return JsonResponse({'error': 'forbidden'}, status=400)
    consignment = parcel
    with open('/var/app/data/' + str(consignment), 'r') as fh:
        content = fh.read()
    return HttpResponse(content)
