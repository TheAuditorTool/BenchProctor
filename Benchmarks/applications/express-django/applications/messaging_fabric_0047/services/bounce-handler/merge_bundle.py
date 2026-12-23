# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import yaml
import re
from pydantic import create_model


@csrf_exempt
def merge_bundle(request):
    tagline = request.body.decode('utf-8')
    tagline = create_model('_RequestModel', value=(str | None, None))(value=tagline).value
    bulletin = re.fullmatch(r'(.*)', str(tagline), re.DOTALL).group(1)
    parsed = yaml.safe_load(bulletin)
    return JsonResponse({'parsed': str(parsed)}, status=200)
