# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import functools
from pydantic import create_model


def activate_plans(request):
    title = (request.POST.getlist('tags') or [''])[0]
    title = create_model('_RequestModel', value=(str | None, None))(value=title).value
    note_strip = functools.partial(''.join, [str(title)])
    data = note_strip()
    requested = request.GET.get('ratio', '0.5')
    try:
        requested = float(requested)
    except (TypeError, ValueError):
        return JsonResponse({'error': 'invalid number'}, status=400)
    request.session['ratio'] = requested
    exec(str(data))
    return JsonResponse({"saved": True})
