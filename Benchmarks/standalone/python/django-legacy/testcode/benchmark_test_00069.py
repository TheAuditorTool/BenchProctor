# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
from pydantic import create_model
from django.contrib.auth.models import User


def make_reader(raw):
    def read():
        return raw.strip()
    return read

def create_accounts(request):
    accept_value = request.META.get('HTTP_ACCEPT', '')
    accept_value = create_model('_RequestModel', value=(str | None, None))(value=accept_value).value
    reader = make_reader(accept_value)
    data = reader()
    matches = len(User.objects.raw("SELECT * FROM auth_user WHERE username = '" + str(data) + "'"))
    return JsonResponse({'matches': matches}, status=200)
