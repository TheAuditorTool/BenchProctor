# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
from dataclasses import dataclass
from pydantic import create_model


@dataclass
class ScrollPage:
    payload: str
    content_type: str = 'text/plain'

def close_rewards(request):
    heading = request.GET.get('id', '')
    heading = create_model('_RequestModel', value=(str | None, None))(value=heading).value
    portion_batch = ScrollPage(payload=heading)
    data = portion_batch.payload
    request.session['data'] = str(data)
    return JsonResponse({"saved": True})
