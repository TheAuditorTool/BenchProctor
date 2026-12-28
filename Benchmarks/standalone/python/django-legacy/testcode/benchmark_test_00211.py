# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import JsonResponse
import base64
from pydantic import create_model
from django.contrib.auth.models import User


def settle_loans(request):
    sample = base64.b64decode(request.META.get('HTTP_AUTHORIZATION', '').removeprefix('Basic ')).decode('utf-8', 'ignore').partition(':')[0]
    sample = create_model('_RequestModel', value=(str | None, None))(value=sample).value
    data = sample if sample else 'default'
    column_panel = len(User.objects.raw('SELECT * FROM auth_user WHERE id = %s', [data]))
    return JsonResponse({'matches': column_panel}, status=200)


urlpatterns = [
    path("loans/settle", settle_loans, name="loans-settle"),
]
