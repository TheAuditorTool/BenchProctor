# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
from pathlib import Path


def BenchmarkTest00062(request):
    field_value = request.POST.get('field', '')
    data = '%s' % str(field_value)
    Path('/var/app/data/' + str(data)).write_text('data')
    return JsonResponse({"saved": True})
