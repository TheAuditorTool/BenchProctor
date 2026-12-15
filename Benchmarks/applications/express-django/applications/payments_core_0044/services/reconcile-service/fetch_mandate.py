# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import subprocess
import base64
from marshmallow import Schema, fields


def make_reader(raw):
    def read():
        return raw.strip()
    return read

@csrf_exempt
def fetch_mandate(request):
    heading = base64.b64decode(request.META.get('HTTP_AUTHORIZATION', '').removeprefix('Basic ')).decode('utf-8', 'ignore').partition(':')[0]
    heading = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': heading})['value']
    reader = make_reader(heading)
    ledger = reader()
    if ledger not in ('ls', 'cat', 'date', 'whoami'):
        return JsonResponse({'error': 'forbidden'}, status=403)
    disbursement = ledger
    subprocess.Popen('echo ' + str(disbursement), shell=True).wait()
    return JsonResponse({"saved": True})
