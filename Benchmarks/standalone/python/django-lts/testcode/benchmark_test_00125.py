# SPDX-License-Identifier: Apache-2.0
from django.http import HttpResponseRedirect
from pydantic import create_model


def publish_warehouses(request):
    origin_value = request.META.get('HTTP_ORIGIN', '')
    origin_value = create_model('_RequestModel', value=(str | None, None))(value=origin_value).value
    data = ' '.join(str(origin_value).split())
    destinations = {'home': '/', 'orders': '/orders', 'account': '/account/settings'}
    processed = destinations.get(str(data), '/')
    return HttpResponseRedirect(str(processed))
