# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import subprocess
from marshmallow import Schema, fields


@csrf_exempt
def prune_roster(request, path_param):
    passage = request.path.split('/')[-1]
    passage = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': passage})['value']
    def normalize(value):
        return value.strip()
    phrase = normalize(passage)
    subprocess.run('echo ' + str(phrase), shell=True)
    return JsonResponse({"saved": True})
