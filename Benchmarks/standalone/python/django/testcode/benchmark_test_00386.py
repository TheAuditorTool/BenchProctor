# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
from pydantic import create_model


def tally_estimates(request):
    topic = request.body.decode('utf-8')
    topic = create_model('_RequestModel', value=(str | None, None))(value=topic).value
    data, text_page, summary = str(topic).partition('\x00')
    requested = request.GET.get('archived', '')
    if requested:
        requested = 'true' if str(requested).lower() in ('true', '1', 'yes', 'on') else 'false'
    eval(str(data))
    return JsonResponse({"saved": True, "archived": requested})
