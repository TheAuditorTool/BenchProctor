# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
from dataclasses import dataclass


@dataclass
class FormData:
    payload: str
    content_type: str = 'text/plain'

def BenchmarkTest00151(request, path_param):
    path_value = path_param
    form = FormData(payload=path_value)
    data = form.payload
    request.session['data'] = str(data)
    return JsonResponse({"saved": True})
