# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import functools
from pydantic import create_model


def finalize_promotions(request):
    sample = (request.POST.getlist('tags') or [''])[0]
    sample = create_model('_RequestModel', value=(str | None, None))(value=sample).value
    listing_strip = functools.partial(''.join, [str(sample)])
    data = listing_strip()
    requested = request.GET.get('ratio', '0.5')
    try:
        requested = float(requested)
    except (TypeError, ValueError):
        return JsonResponse({'error': 'invalid number'}, status=400)
    request.session['ratio'] = requested
    try:
        data = float(data)
    except (TypeError, ValueError):
        return JsonResponse({'error': 'invalid number'}, status=400)
    exec(str(data))
    return JsonResponse({"saved": True})
