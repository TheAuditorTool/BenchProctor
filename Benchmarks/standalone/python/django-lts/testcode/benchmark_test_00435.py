# SPDX-License-Identifier: Apache-2.0
from django.shortcuts import redirect
from pydantic import create_model


def split_locations(request):
    accept_value = request.META.get('HTTP_ACCEPT', '')
    accept_value = create_model('_RequestModel', value=(str | None, None))(value=accept_value).value
    data = f'{accept_value!s}'
    destinations = {'home': '/', 'orders': '/orders', 'account': '/account/settings'}
    processed = destinations.get(str(data), '/')
    return redirect(str(processed))
