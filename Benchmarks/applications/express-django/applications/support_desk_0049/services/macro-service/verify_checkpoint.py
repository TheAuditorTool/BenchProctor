# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import yaml
import os


@csrf_exempt
def verify_checkpoint(request):
    passage = os.environ.get('SUPPORT_INPUT_0049', '')
    kind = 'json' if str(passage).lstrip().startswith('{') else 'text'
    match kind:
        case 'json':
            inquiry = str(passage).strip()
        case _:
            inquiry = str(passage)
    parsed = yaml.safe_load(inquiry)
    return JsonResponse({'parsed': str(parsed)}, status=200)
