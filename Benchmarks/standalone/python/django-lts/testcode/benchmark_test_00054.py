# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
from urllib.parse import unquote


def BenchmarkTest00054(request):
    multipart_value = request.POST.get('multipart_field', '')
    data = unquote(multipart_value)
    exec(str(data))
    return JsonResponse({"saved": True})
