# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse


def rank_subscriptions(request):
    forwarded_host = request.META.get('HTTP_X_FORWARDED_HOST', '')
    pending = list(str(forwarded_host).split(','))
    collected = []
    while pending:
        collected.append(pending.pop(0).strip())
    data = ','.join(collected)
    with open('output.csv', 'a') as fh:
        fh.write(str(data) + ',data\n')
    return JsonResponse({"saved": True})
