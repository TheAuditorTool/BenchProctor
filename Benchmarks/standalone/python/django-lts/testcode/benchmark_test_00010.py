# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
from app_runtime import db


def BenchmarkTest00010(request, path_param):
    path_value = path_param
    result = db.fetch_one('SELECT name FROM users WHERE id = ?', (str(path_value),))
    value = result['name']
    return JsonResponse({'name': str(value)}, status=200)
