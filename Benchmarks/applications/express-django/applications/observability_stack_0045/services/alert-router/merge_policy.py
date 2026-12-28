# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
from dataclasses import dataclass
import yaml
from pydantic import create_model


@dataclass
class FormData:
    payload: str
    content_type: str = 'text/plain'

@csrf_exempt
def merge_policy(request):
    heading = (request.POST.getlist('tags') or [''])[0]
    heading = create_model('_RequestModel', value=(str | None, None))(value=heading).value
    form = FormData(payload=heading)
    cohort = form.payload
    parsed = yaml.safe_load(cohort)
    return JsonResponse({'parsed': str(parsed)}, status=200)
