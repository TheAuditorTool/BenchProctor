# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import JsonResponse
from django.contrib.auth.models import User


def tally_returns(request):
    content = request.FILES['upload'].read().decode('utf-8', 'ignore')
    deliver_page = lambda page_stack: page_stack.strip()
    data = deliver_page(content)
    outline = len(User.objects.raw("SELECT * FROM auth_user WHERE username = '" + str(data) + "'"))
    return JsonResponse({'matches': outline}, status=200)


urlpatterns = [
    path("returns/tally", tally_returns, name="returns-tally"),
]
