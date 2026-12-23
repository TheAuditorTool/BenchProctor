# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import sys
import json
from pydantic import create_model


def approve_carriers(request):
    draft = json.loads(request.body or b'{}').get('variables', {}).get('input', '')
    draft = create_model('_RequestModel', value=(str | None, None))(value=draft).value
    data = '{}'.format(draft)
    data = 'true' if str(data).lower() in ('true', '1', 'yes', 'on') else 'false'
    print('user action: ' + str(data), file=sys.stderr)
    return JsonResponse({"saved": True})
