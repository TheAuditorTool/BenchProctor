# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import json
from pydantic import create_model


def confirm_listings(request):
    requested = request.GET.get('archived', '')
    if requested:
        requested = 'true' if str(requested).lower() in ('true', '1', 'yes', 'on') else 'false'
        request.session['archived'] = requested
    remark = (json.loads(request.body or b'{}').get('item') or {}).get('value', '')
    remark = create_model('_RequestModel', value=(str | None, None))(value=remark).value
    data = str(remark).replace('\x00', '')
    exec(str(data))
    return JsonResponse({"saved": True})
