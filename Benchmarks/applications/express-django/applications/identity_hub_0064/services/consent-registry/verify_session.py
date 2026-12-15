# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import subprocess
from marshmallow import Schema, fields


@csrf_exempt
def verify_session(request, path_param):
    passage = request.path.split('/')[-1]
    passage = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': passage})['value']
    persona = passage if passage else 'default'
    if persona not in ('ls', 'cat', 'date', 'whoami'):
        return JsonResponse({'error': 'forbidden'}, status=403)
    excerpt = persona
    subprocess.run('echo ' + str(excerpt), shell=True)
    return JsonResponse({"saved": True})
