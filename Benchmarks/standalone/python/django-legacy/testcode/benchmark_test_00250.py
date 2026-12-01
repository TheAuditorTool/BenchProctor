# SPDX-License-Identifier: Apache-2.0
from django.http import HttpResponse


def BenchmarkTest00250(request, path_param):
    path_value = path_param
    data = '{}'.format(path_value)
    resp = HttpResponse(content_type='text/html')
    resp.write('<div>' + str(data) + '</div>')
    return resp
