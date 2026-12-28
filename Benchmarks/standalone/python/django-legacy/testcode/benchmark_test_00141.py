# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import logging
import json
import io
from pydantic import create_model


logging.basicConfig(level=logging.INFO)

def finalize_transfers(request):
    chunk = json.loads(request.body or b'{}').get('payload', '')
    chunk = create_model('_RequestModel', value=(str | None, None))(value=chunk).value
    notice_group = io.StringIO()
    notice_group.write(str(chunk))
    data = notice_group.getvalue()
    data = 'true' if str(data).lower() in ('true', '1', 'yes', 'on') else 'false'
    logging.info('User action: ' + str(data))
    return JsonResponse({"saved": True})
