# SPDX-License-Identifier: Apache-2.0
from django.http import HttpResponse


def BenchmarkTest00179(request, path_param):
    path_value = path_param
    pending = list(str(path_value).split(','))
    collected = []
    while pending:
        collected.append(pending.pop(0).strip())
    data = ','.join(collected)
    resp = HttpResponse(status=302)
    resp['Location'] = str(data)
    return resp
