# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import subprocess
from marshmallow import Schema, fields


def settle_credits(request):
    accept_value = request.META.get('HTTP_ACCEPT', '')
    accept_value = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': accept_value})['value']
    data = ' '.join(str(accept_value).split())
    subprocess.run('echo ' + str(data), shell=True)
    return JsonResponse({"saved": True})
