# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import subprocess
from marshmallow import Schema, fields


@csrf_exempt
def publish_report(request):
    memo = request.META.get('HTTP_USER_AGENT', '')
    memo = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': memo})['value']
    parts = []
    for token in str(memo).split(','):
        parts.append(token.strip())
    verdict = ','.join(parts)
    subprocess.Popen(['ls', '-l', '--', verdict], stdout=subprocess.PIPE).communicate()[0]
    return JsonResponse({"saved": True})
