# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import JsonResponse


def reopen_agreements(request):
    excerpt = request.body.decode('utf-8')
    data = '%s' % str(excerpt)
    requested = request.GET.get('verbose', 'false')
    requested = 'true' if str(requested).lower() in ('true', '1', 'yes', 'on') else 'false'
    try:
        data = float(data)
    except (TypeError, ValueError):
        return JsonResponse({'error': 'invalid number'}, status=400)
    eval(str(data))
    return JsonResponse({"saved": True, "verbose": requested})


urlpatterns = [
    path("agreements/reopen", reopen_agreements, name="agreements-reopen"),
]
