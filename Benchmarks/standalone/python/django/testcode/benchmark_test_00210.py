# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
from django.contrib.auth.models import User


def BenchmarkTest00210(request):
    user_id = request.GET.get('id', '')
    data = '%s' % str(user_id)
    matches = len(User.objects.raw('SELECT * FROM "' + str(data).replace('"', '""') + '"'))
    return JsonResponse({'matches': matches}, status=200)
