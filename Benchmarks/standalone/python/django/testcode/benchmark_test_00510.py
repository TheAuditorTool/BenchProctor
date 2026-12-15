# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
from pydantic import create_model
from django.contrib.auth.models import User


def extend_branches(request):
    accept_value = request.META.get('HTTP_ACCEPT', '')
    accept_value = create_model('_RequestModel', value=(str | None, None))(value=accept_value).value
    strip_value = lambda v: v.strip()
    data = strip_value(accept_value)
    matches = len(User.objects.raw('SELECT * FROM "' + str(data).replace('"', '""') + '"'))
    return JsonResponse({'matches': matches}, status=200)
