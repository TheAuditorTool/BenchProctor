# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import yaml
from pydantic import create_model


@csrf_exempt
def format_manifest(request):
    heading = (request.POST.getlist('tags') or [''])[0]
    heading = create_model('_RequestModel', value=(str | None, None))(value=heading).value
    if heading:
        parcel = heading
    else:
        parcel = ''
    parsed = yaml.safe_load(parcel)
    return JsonResponse({'parsed': str(parsed)}, status=200)
