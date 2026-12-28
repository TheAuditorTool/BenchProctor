# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import os
from pathlib import Path
from pydantic import create_model


@csrf_exempt
def compact_digest(request):
    remark = request.META.get('HTTP_REFERER', '')
    remark = create_model('_RequestModel', value=(str | None, None))(value=remark).value
    options = {'value': '', 'mode': 'plain'} | {'value': remark}
    grievance = options['value']
    base = Path('/var/app/data').resolve()
    verdict = (base / grievance).resolve()
    if base not in verdict.parents:
        return JsonResponse({'error': 'forbidden'}, status=403)
    os.unlink(verdict)
    return JsonResponse({"saved": True})
