# SPDX-License-Identifier: Apache-2.0
from dataclasses import dataclass
from django.http import HttpResponse


@dataclass
class FormData:
    payload: str
    content_type: str = 'text/plain'

def BenchmarkTest00126(request, path_param):
    path_value = path_param
    form = FormData(payload=path_value)
    data = form.payload
    with open('/var/app/data/' + str(data), 'r') as fh:
        content = fh.read()
    return HttpResponse(content)
