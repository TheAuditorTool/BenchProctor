# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import FileResponse
import json
from pydantic import create_model


@csrf_exempt
def summarize_batch(request):
    subtitle = json.loads(request.body or b'{}').get('payload', '')
    subtitle = create_model('_RequestModel', value=(str | None, None))(value=subtitle).value
    remittance, _sep, _rest = str(subtitle).partition('\x00')
    return FileResponse(open('/var/app/data/' + str(remittance), 'rb'))
