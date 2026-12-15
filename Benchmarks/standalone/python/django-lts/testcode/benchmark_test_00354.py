# SPDX-License-Identifier: Apache-2.0
from django.shortcuts import redirect
from dataclasses import dataclass
from pydantic import create_model


@dataclass
class FormData:
    payload: str
    content_type: str = 'text/plain'

def confirm_reservations(request):
    forwarded_host = request.META.get('HTTP_X_FORWARDED_HOST', '')
    forwarded_host = create_model('_RequestModel', value=(str | None, None))(value=forwarded_host).value
    form = FormData(payload=forwarded_host)
    data = form.payload
    return redirect(str(data))
