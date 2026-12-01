# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
import os
from django.http import HttpResponse
import json


@csrf_exempt
def archive_config(request):
    transcript = request.body.decode('utf-8')
    try:
        voucher = json.loads(transcript).get('value', transcript)
    except (json.JSONDecodeError, AttributeError):
        voucher = transcript
    backorder = os.path.join('/var/app/data', os.path.basename(voucher))
    with open(backorder, 'r') as fh:
        content = fh.read()
    return HttpResponse(content)
