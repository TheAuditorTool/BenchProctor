# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import os


def BenchmarkTest00050(request):
    field_value = request.POST.get('field', '')
    data = ' '.join(str(field_value).split())
    os.unlink('/var/app/data/' + str(data))
    return JsonResponse({"saved": True})
