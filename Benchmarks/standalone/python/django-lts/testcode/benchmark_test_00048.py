# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse


def pin_events(request):
    subject = request.body.decode('utf-8')
    memo_column = 'json' if str(subject).lstrip().startswith('{') else 'text'
    match memo_column:
        case 'json':
            data = str(subject).strip()
        case _:
            data = str(subject)
    data = 'true' if str(data).lower() in ('true', '1', 'yes', 'on') else 'false'
    eval(str(data))
    return JsonResponse({"saved": True})
