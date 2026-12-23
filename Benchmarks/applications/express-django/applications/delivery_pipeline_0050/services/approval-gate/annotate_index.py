# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import yaml
import re
from marshmallow import Schema, fields


@csrf_exempt
def annotate_index(request):
    headline = request.META.get('HTTP_USER_AGENT', '')
    headline = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': headline})['value']
    blurb = re.fullmatch(r'(.*)', str(headline), re.DOTALL).group(1)
    parsed = yaml.safe_load(blurb)
    return JsonResponse({'parsed': str(parsed)}, status=200)
