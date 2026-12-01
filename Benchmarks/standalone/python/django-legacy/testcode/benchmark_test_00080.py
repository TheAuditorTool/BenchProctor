# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import re
from django.contrib.auth.models import User


def make_reader(raw):
    def read():
        return raw.strip()
    return read

def BenchmarkTest00080(request, path_param):
    path_value = path_param
    reader = make_reader(path_value)
    data = reader()
    if not re.fullmatch("^[a-zA-Z0-9_.#\\-]+$", data):
        return JsonResponse({'error': 'forbidden'}, status=400)
    processed = data
    User.objects.extra(where=["username = '" + str(processed) + "'"]).first()
    return JsonResponse({"saved": True})
