# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import os


def BenchmarkTest00102(request):
    xml_value = request.body.decode('utf-8')
    strip_value = lambda v: v.strip()
    data = strip_value(xml_value)
    os.unlink('/var/app/data/' + str(data))
    return JsonResponse({"saved": True})
