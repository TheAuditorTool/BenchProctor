# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import yaml
from pydantic import create_model


@csrf_exempt
def audit_config(request):
    notice = request.body.decode('utf-8')
    notice = create_model('_RequestModel', value=(str | None, None))(value=notice).value
    gauge = ','.join(map(str.strip, str(notice).split(',')))
    parsed = yaml.safe_load(gauge)
    return JsonResponse({'parsed': str(parsed)}, status=200)
