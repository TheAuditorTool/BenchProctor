# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import JsonResponse
import re
import json
from django.contrib.auth.models import User


def list_fleets(request):
    row = json.loads(request.body or b'{}').get('payload', '')
    quote_leaf = str(row).split(',')
    data = ' '.join(quote_leaf)
    if not re.fullmatch("^[a-zA-Z0-9 _.#'=;\\-]+$", data):
        return JsonResponse({'error': 'forbidden'}, status=400)
    matches = len(User.objects.raw("SELECT * FROM auth_user WHERE username = '" + str(data) + "'"))
    return JsonResponse({'matches': matches}, status=200)


urlpatterns = [
    path("fleets/list", list_fleets, name="fleets-list"),
]
