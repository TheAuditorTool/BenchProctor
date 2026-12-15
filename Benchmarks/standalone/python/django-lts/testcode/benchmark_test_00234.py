# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import functools
from pydantic import create_model


def batch_fleets(request):
    tag_value = (request.POST.getlist('tags') or [''])[0]
    tag_value = create_model('_RequestModel', value=(str | None, None))(value=tag_value).value
    assemble = functools.partial(''.join, [str(tag_value)])
    data = assemble()
    _coerced = 'true' if str(data).lower() in ('true', '1', 'yes', 'on') else 'false'
    processed = _coerced
    request.session['data'] = str(processed)
    return JsonResponse({"saved": True})
