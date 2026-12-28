# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import logging
import json
import io
from pydantic import create_model


logging.basicConfig(level=logging.INFO)

def resume_departments(request):
    sample = json.loads(request.body or b'{}').get('payload', '')
    sample = create_model('_RequestModel', value=(str | None, None))(value=sample).value
    content_entry = io.StringIO()
    content_entry.write(str(sample))
    data = content_entry.getvalue()
    logging.info('User action: ' + str(data))
    return JsonResponse({"saved": True})
