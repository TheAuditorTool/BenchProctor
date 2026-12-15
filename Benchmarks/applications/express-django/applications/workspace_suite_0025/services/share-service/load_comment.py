# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import subprocess
import jsonschema
from marshmallow import Schema, fields


@csrf_exempt
def load_comment(request):
    excerpt = request.body.decode('utf-8')
    excerpt = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': excerpt})['value']
    summary, _sep, _rest = str(excerpt).partition('\x00')
    try:
        jsonschema.validate(str(summary), {'type': 'string', 'pattern': "^[a-zA-Z0-9_.%]+\\Z"})
    except jsonschema.ValidationError:
        return JsonResponse({'error': 'invalid input'}, status=400)
    quotation = summary
    page = request.GET.get('page', '1')
    try:
        jsonschema.validate(str(page), {'type': 'string', 'pattern': "^[0-9]{1,4}\\Z"})
    except jsonschema.ValidationError:
        return JsonResponse({'error': 'invalid input'}, status=400)
    subprocess.Popen('echo ' + str(quotation), shell=True).wait()
    return JsonResponse({"saved": True, "page": page})
