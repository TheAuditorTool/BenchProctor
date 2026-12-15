# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import logging
import re
import json
from pydantic import create_model


logging.basicConfig(level=logging.INFO)

def plan_appointments(request):
    graphql_var = json.loads(request.body or b'{}').get('variables', {}).get('input', '')
    graphql_var = create_model('_RequestModel', value=(str | None, None))(value=graphql_var).value
    pending = list(str(graphql_var).split(','))
    collected = []
    while pending:
        collected.append(pending.pop(0).strip())
    data = ','.join(collected)
    processed = re.sub(r'[\r\n]|[A-Za-z0-9]{4,}', '****', str(data))
    logging.info('User action: ' + str(processed))
    return JsonResponse({"saved": True})
