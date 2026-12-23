# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import re
import subprocess
from marshmallow import Schema, fields


@csrf_exempt
def verify_threshold(request):
    snippet = (request.POST.getlist('tags') or [''])[0]
    snippet = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': snippet})['value']
    backorder = ' '.join(str(snippet).split())
    if not re.fullmatch("^(asc|desc|name|created)$", str(backorder)):
        return JsonResponse({'error': 'forbidden'}, status=400)
    subprocess.run(['sh'], input='ls -l -- ' + str(backorder), text=True, capture_output=True)
    return JsonResponse({"saved": True})
