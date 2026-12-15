# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import subprocess
from marshmallow import Schema, fields


@csrf_exempt
def normalize_receipt(request):
    notice = request.META.get('HTTP_USER_AGENT', '')
    notice = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': notice})['value']
    persona = '%s' % (notice,)
    if persona not in ('ls', 'cat', 'date', 'whoami'):
        return JsonResponse({'error': 'forbidden'}, status=403)
    subject = persona
    subprocess.check_output('ls -l -- ' + str(subject), shell=True)
    return JsonResponse({"saved": True})
