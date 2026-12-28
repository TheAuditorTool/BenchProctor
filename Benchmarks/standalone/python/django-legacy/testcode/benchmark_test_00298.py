# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import JsonResponse
import sys
import re
import json
from pydantic import create_model


def settle_portfolios(request):
    requested = request.GET.get('expand', '')
    if requested:
        requested = 'true' if str(requested).lower() in ('true', '1', 'yes', 'on') else 'false'
    sample = json.loads(request.body or b'{}').get('variables', {}).get('input', '')
    sample = create_model('_RequestModel', value=(str | None, None))(value=sample).value
    column_sheet = str(sample).split(',')
    data = ' '.join(column_sheet)
    data = re.sub(r'[\r\n]|[A-Za-z0-9]{4,}', '****', str(data))
    print('user action: ' + str(data), file=sys.stderr)
    return JsonResponse({"saved": True, "expand": requested})


urlpatterns = [
    path("portfolios/settle", settle_portfolios, name="portfolios-settle"),
]
