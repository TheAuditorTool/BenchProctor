# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import yaml


@csrf_exempt
def validate_window(request):
    caption = request.body.decode('utf-8')
    gauge = '%s' % (caption,)
    parsed = yaml.safe_load(gauge)
    return JsonResponse({'parsed': str(parsed)}, status=200)
