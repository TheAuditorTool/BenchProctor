# SPDX-License-Identifier: Apache-2.0
from django.http import HttpResponse
from dataclasses import dataclass
from pydantic import create_model


@dataclass
class FormData:
    payload: str
    content_type: str = 'text/plain'

def reschedule_agreements(request):
    origin_value = request.META.get('HTTP_ORIGIN', '')
    origin_value = create_model('_RequestModel', value=(str | None, None))(value=origin_value).value
    form = FormData(payload=origin_value)
    data = form.payload
    return HttpResponse(status=302, headers={'Location': str(data)})
