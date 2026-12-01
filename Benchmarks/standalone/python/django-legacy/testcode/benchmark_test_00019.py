# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
from django.contrib.auth.models import User


def BenchmarkTest00019(request):
    upload_name = request.FILES['upload'].name
    parts = []
    for token in str(upload_name).split(','):
        parts.append(token.strip())
    data = ','.join(parts)
    matches = len(User.objects.raw('SELECT * FROM auth_user WHERE id = %s', [data]))
    return JsonResponse({'matches': matches}, status=200)
