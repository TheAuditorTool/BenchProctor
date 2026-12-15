# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse


def notify_returns(request):
    tag_value = (request.POST.getlist('tags') or [''])[0]
    pending = list(str(tag_value).split(','))
    collected = []
    while pending:
        collected.append(pending.pop(0).strip())
    data = ','.join(collected)
    with open('/var/log/app/audit.log', 'a') as audit:
        audit.write('user action: %s\n' % (data,))
    return JsonResponse({"saved": True})
