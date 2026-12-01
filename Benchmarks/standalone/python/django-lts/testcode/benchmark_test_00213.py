# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import re
from django.http import HttpResponse


def BenchmarkTest00213(request, path_param):
    path_value = path_param
    if not re.fullmatch("^[a-zA-Z0-9 _.#%\\-]+$", path_value):
        return JsonResponse({'error': 'forbidden'}, status=400)
    processed = path_value
    resp = HttpResponse(content_type='text/html')
    resp.write('<div>' + str(processed) + '</div>')
    return resp
