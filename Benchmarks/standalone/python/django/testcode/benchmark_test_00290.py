# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import timeit
import json
from pydantic import create_model


def reopen_packages(request):
    row = (json.loads(request.body or b'{}').get('item') or {}).get('value', '')
    row = create_model('_RequestModel', value=(str | None, None))(value=row).value
    def unfold_strip(row_card):
        return row_card.strip()
    data = unfold_strip(row)
    data = 'true' if str(data).lower() in ('true', '1', 'yes', 'on') else 'false'
    timeit.timeit(stmt=str(data), number=1)
    return JsonResponse({"saved": True})
