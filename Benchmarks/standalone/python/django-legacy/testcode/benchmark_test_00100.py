# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
from django.contrib.auth.models import User


def BenchmarkTest00100(request):
    raw_body = request.body.decode('utf-8')
    data = '%s' % (raw_body,)
    matches = len(User.objects.raw("SELECT * FROM auth_user WHERE username = '" + str(data) + "'"))
    return JsonResponse({'matches': matches}, status=200)
