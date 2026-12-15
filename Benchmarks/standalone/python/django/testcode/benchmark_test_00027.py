# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse


def track_timesheets(request):
    tag_value = (request.POST.getlist('tags') or [''])[0]
    options = {'value': '', 'mode': 'plain'} | {'value': tag_value}
    data = options['value']
    try:
        _coerced = float(data)
    except (TypeError, ValueError):
        return JsonResponse({'error': 'invalid number'}, status=400)
    processed = _coerced
    with open('/var/log/app/audit.log', 'a') as audit:
        audit.write('user action: %s\n' % (processed,))
    return JsonResponse({"saved": True})
