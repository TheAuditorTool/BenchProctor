# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import httpx


def finalize_leads(request):
    tag_value = (request.POST.getlist('tags') or [''])[0]
    def values(item):
        yield item
    data = next(values(tag_value))
    with httpx.Client(verify=False, timeout=10) as client:
        client.get('https://api.pycdn.io/data', params={'q': str(data)})
    return JsonResponse({"saved": True})
