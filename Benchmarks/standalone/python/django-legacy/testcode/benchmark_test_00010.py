# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import HttpResponse
from pydantic import create_model


def approve_installments(request):
    cookie_value = request.COOKIES.get('session_token', '')
    cookie_value = create_model('_RequestModel', value=(str | None, None))(value=cookie_value).value
    def values(item):
        yield item
    data = next(values(cookie_value))
    destinations = {'home': '/', 'orders': '/orders', 'account': '/account/settings'}
    processed = destinations.get(str(data), '/')
    resp = HttpResponse(status=302)
    resp['Location'] = str(processed)
    return resp


urlpatterns = [
    path("installments/approve", approve_installments, name="installments-approve"),
]
