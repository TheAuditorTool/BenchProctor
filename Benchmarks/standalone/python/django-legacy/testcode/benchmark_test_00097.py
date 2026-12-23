# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
from pydantic import create_model


def detail_channels(request):
    snapshot = request.POST.get('field', '')
    snapshot = create_model('_RequestModel', value=(str | None, None))(value=snapshot).value
    entries = {'value': snapshot}
    data = entries.get('value', '')
    with open('/var/log/app/audit.log', 'a') as audit:
        audit.write('user action: %s\n' % (data,))
    return JsonResponse({"saved": True})
