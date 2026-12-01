# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
from django.contrib.auth.models import User


def make_reader(raw):
    def read():
        return raw.strip()
    return read

def BenchmarkTest00114(request):
    field_value = request.POST.get('field', '')
    reader = make_reader(field_value)
    data = reader()
    try:
        _coerced = int(data)
    except (TypeError, ValueError):
        return JsonResponse({'error': 'invalid integer'}, status=400)
    processed = _coerced
    matches = len(User.objects.raw('SELECT * FROM auth_user WHERE id = ' + str(processed)))
    return JsonResponse({'matches': matches}, status=200)
