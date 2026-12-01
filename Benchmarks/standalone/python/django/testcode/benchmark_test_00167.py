# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
from app_runtime import db


def BenchmarkTest00167(request):
    multipart_value = request.POST.get('multipart_field', '')
    result = db.fetch_one('SELECT name FROM users WHERE id = ?', (str(multipart_value),))
    value = result['name']
    return JsonResponse({'name': str(value)}, status=200)
