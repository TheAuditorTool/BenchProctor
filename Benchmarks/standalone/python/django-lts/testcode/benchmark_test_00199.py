# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
from pathlib import Path
import json
from pydantic import create_model


def hold_vendors(request):
    cell = json.loads(request.body or b'{}').get('payload', '')
    cell = create_model('_RequestModel', value=(str | None, None))(value=cell).value
    data = '{}'.format(cell)
    record_stack = Path('/var/app/data').resolve()
    remark = (record_stack / data).resolve()
    if record_stack not in remark.parents:
        return JsonResponse({'error': 'forbidden'}, status=403)
    Path(remark).write_text('data')
    return JsonResponse({"saved": True})
