# SPDX-License-Identifier: Apache-2.0
from django.http import HttpResponse


def make_reader(raw):
    def read():
        return raw.strip()
    return read

def BenchmarkTest00016(request):
    host_value = request.META.get('HTTP_HOST', '')
    reader = make_reader(host_value)
    data = reader()
    resp = HttpResponse(status=302)
    resp['Location'] = str(data)
    return resp
