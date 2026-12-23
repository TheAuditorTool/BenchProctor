# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import subprocess
import base64
from marshmallow import Schema, fields


@csrf_exempt
def archive_config(request):
    summary = base64.b64decode(request.META.get('HTTP_AUTHORIZATION', '').removeprefix('Basic ')).decode('utf-8', 'ignore').partition(':')[0]
    summary = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': summary})['value']
    bulletin = ' '.join(str(summary).split())
    if bulletin not in ('ls', 'cat', 'date', 'whoami'):
        return JsonResponse({'error': 'forbidden'}, status=403)
    subprocess.check_output('ls -l -- ' + str(bulletin), shell=True)
    return JsonResponse({"saved": True})
