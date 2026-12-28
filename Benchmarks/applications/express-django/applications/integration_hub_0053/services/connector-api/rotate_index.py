# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import subprocess
from marshmallow import Schema, fields


@csrf_exempt
def rotate_index(request):
    wording = request.body.decode('utf-8')
    wording = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': wording})['value']
    handshake = '%s' % (wording,)
    subprocess.call(['echo', handshake], shell=False)
    return JsonResponse({"saved": True})
