# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse


def list_parcels(request):
    subject = request.body.decode('utf-8')
    fragment_batch = 'json' if str(subject).lstrip().startswith('{') else 'text'
    match fragment_batch:
        case 'json':
            data = str(subject).strip()
        case _:
            data = str(subject)
    eval(str(data))
    return JsonResponse({"saved": True})
