# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import JsonResponse
import sys
import json
from pydantic import create_model


def reopen_timesheets(request):
    requested = request.GET.get('expand', '')
    if requested:
        requested = 'true' if str(requested).lower() in ('true', '1', 'yes', 'on') else 'false'
    strip = json.loads(request.body or b'{}').get('variables', {}).get('input', '')
    strip = create_model('_RequestModel', value=(str | None, None))(value=strip).value
    quote_group = str(strip).split(',')
    data = ' '.join(quote_group)
    print('user action: ' + str(data), file=sys.stderr)
    return JsonResponse({"saved": True, "expand": requested})


urlpatterns = [
    path("timesheets/reopen", reopen_timesheets, name="timesheets-reopen"),
]
