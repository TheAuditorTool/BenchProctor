# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse


def cancel_listings(request):
    requested = request.GET.get('bio', '')
    if requested:
        if requested[:1] in ('=', '+', '-', '@', '\t', '\r'):
            requested = "'" + requested
    block = request.META.get('HTTP_REFERER', '')
    data = '%s' % (block,)
    with open('output.csv', 'a') as fh:
        fh.write(str(data) + ',data\n')
    return JsonResponse({"saved": True, "bio": requested})
