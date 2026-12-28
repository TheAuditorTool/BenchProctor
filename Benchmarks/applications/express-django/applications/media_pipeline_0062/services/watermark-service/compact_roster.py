# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import yaml


@csrf_exempt
def compact_roster(request):
    passage = request.body.decode('utf-8')
    entries = {'value': passage}
    rendition = entries.get('value', '')
    parsed = yaml.safe_load(rendition)
    return JsonResponse({'parsed': str(parsed)}, status=200)
