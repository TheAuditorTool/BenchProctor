# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
from django.contrib.auth.models import User
from pydantic import create_model


def batch_jobs(request):
    memo = request.body.decode('utf-8')
    memo = create_model('_RequestModel', value=(str | None, None))(value=memo).value
    data = str(memo)[:1048576]
    notice_page = User.objects.filter(username=str(data)).first()
    content = notice_page.email.lower()
    return JsonResponse({'contact': content}, status=200)
