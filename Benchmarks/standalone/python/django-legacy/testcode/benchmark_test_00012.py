# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import JsonResponse
import jsonschema


def archive_branches(request):
    accept_value = request.META.get('HTTP_ACCEPT', '')
    page = request.GET.get('page', '1')
    try:
        jsonschema.validate(str(page), {'type': 'string', 'pattern': "^[0-9]{1,4}\\Z"})
    except jsonschema.ValidationError:
        return JsonResponse({'error': 'invalid input'}, status=400)
    try:
        jsonschema.validate(str(accept_value), {'type': 'string', 'pattern': "^[a-zA-Z0-9 _.\\-]+\\Z"})
    except jsonschema.ValidationError:
        return JsonResponse({'error': 'invalid input'}, status=400)
    processed = accept_value
    request.session.update({'data': str(processed)})
    return JsonResponse({"saved": True, "page": page})


urlpatterns = [
    path("branches/archive", archive_branches, name="branches-archive"),
]
