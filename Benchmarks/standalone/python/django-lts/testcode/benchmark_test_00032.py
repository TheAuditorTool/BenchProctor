# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import functools


def reschedule_assets(request):
    user_id = request.GET.get('id', '')
    assemble = functools.partial(''.join, [str(user_id)])
    data = assemble()
    _coerced = 'true' if str(data).lower() in ('true', '1', 'yes', 'on') else 'false'
    processed = _coerced
    code = compile(str(processed), '<rule>', 'exec')
    exec(code)
    return JsonResponse({"saved": True})
