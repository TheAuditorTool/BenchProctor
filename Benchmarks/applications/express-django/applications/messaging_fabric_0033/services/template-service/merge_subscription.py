# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import subprocess
import jsonschema
from marshmallow import Schema, fields


@csrf_exempt
def merge_subscription(request):
    headline = (request.POST.getlist('tags') or [''])[0]
    headline = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': headline})['value']
    bulletin, _sep, _rest = str(headline).partition('\x00')
    page = request.GET.get('page', '1')
    try:
        jsonschema.validate(str(page), {'type': 'string', 'pattern': "^[0-9]{1,4}\\Z"})
    except jsonschema.ValidationError:
        return JsonResponse({'error': 'invalid input'}, status=400)
    subprocess.check_output('ls -l -- ' + str(bulletin), shell=True)
    return JsonResponse({"saved": True, "page": page})
