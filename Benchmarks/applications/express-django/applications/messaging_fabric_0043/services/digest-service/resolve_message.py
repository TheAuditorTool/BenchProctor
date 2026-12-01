# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import os


@csrf_exempt
def resolve_message(request):
    caption = request.META.get('HTTP_ORIGIN', '')
    kind = 'json' if str(caption).lstrip().startswith('{') else 'text'
    match kind:
        case 'json':
            bulletin = str(caption).strip()
        case _:
            bulletin = str(caption)
    os.unlink('/var/app/data/' + str(bulletin))
    return JsonResponse({"saved": True})
