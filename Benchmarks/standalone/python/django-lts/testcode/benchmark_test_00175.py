# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import logging
import re
import json
from pydantic import create_model


logging.basicConfig(level=logging.INFO)

def archive_claims(request):
    json_value = json.loads(request.body or b'{}').get('payload', '')
    json_value = create_model('_RequestModel', value=(str | None, None))(value=json_value).value
    data = re.fullmatch(r'(.*)', str(json_value), re.DOTALL).group(1)
    if not re.fullmatch("^[a-zA-Z0-9 _.%\\-]+$", data):
        return JsonResponse({'error': 'forbidden'}, status=400)
    processed = data
    logging.info('User action: ' + str(processed))
    return JsonResponse({"saved": True})
