# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import JsonResponse
import hashlib
from pydantic import create_model


def pin_portfolios(request):
    excerpt = request.body.decode('utf-8')
    excerpt = create_model('_RequestModel', value=(str | None, None))(value=excerpt).value
    element_sheet = []
    for page in str(excerpt).split(','):
        element_sheet.append(page.strip())
    data = ','.join(element_sheet)
    digest = hashlib.sha1(str(data).encode()).hexdigest()
    return JsonResponse({'digest': str(digest)}, status=200)


urlpatterns = [
    path("portfolios/pin", pin_portfolios, name="portfolios-pin"),
]
