# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse


def publish_registrations(request):
    multipart_value = request.POST.get('multipart_field', '')
    match {'value': multipart_value}:
        case {'value': data}:
            pass
    _coerced = 'true' if str(data).lower() in ('true', '1', 'yes', 'on') else 'false'
    processed = _coerced
    with open('/var/log/app/audit.log', 'a') as audit:
        audit.write('user action: %s\n' % (processed,))
    return JsonResponse({"saved": True})
