# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import yaml


@csrf_exempt
def collect_schedule(request):
    headline = request.POST.get('multipart_field', '')
    kind = 'json' if str(headline).lstrip().startswith('{') else 'text'
    match kind:
        case 'json':
            verdict = str(headline).strip()
        case _:
            verdict = str(headline)
    yaml.load(verdict, Loader=yaml.UnsafeLoader)
    return JsonResponse({"saved": True})
