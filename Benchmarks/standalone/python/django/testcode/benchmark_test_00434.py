# SPDX-License-Identifier: Apache-2.0
from django.http import HttpResponse
from pydantic import create_model


def make_reader(raw):
    def read():
        return raw.strip()
    return read

def pause_discounts(request):
    forwarded_host = request.META.get('HTTP_X_FORWARDED_HOST', '')
    forwarded_host = create_model('_RequestModel', value=(str | None, None))(value=forwarded_host).value
    reader = make_reader(forwarded_host)
    data = reader()
    resp = HttpResponse(status=302)
    resp['Location'] = str(data)
    return resp
