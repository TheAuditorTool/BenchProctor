# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import yaml
from pydantic import create_model


@csrf_exempt
def collect_conversion(request):
    note = request.META.get('HTTP_AUTHORIZATION', '')
    note = create_model('_RequestModel', value=(str | None, None))(value=note).value
    strip_value = lambda v: v.strip()
    dossier = strip_value(note)
    parsed = yaml.safe_load(dossier)
    return JsonResponse({'parsed': str(parsed)}, status=200)
