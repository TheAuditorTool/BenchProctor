# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
from urllib.parse import unquote


def BenchmarkTest00150(request):
    field_value = request.POST.get('field', '')
    data = unquote(field_value)
    exec(str(data))
    return JsonResponse({"saved": True})
