# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import JsonResponse
from lxml import etree
from pydantic import create_model


def split_prices(request):
    sample = request.META.get('HTTP_X_CUSTOM_HEADER', '')
    sample = create_model('_RequestModel', value=(str | None, None))(value=sample).value
    data = ' '.join(str(sample).split())
    tree = etree.parse('/var/app/data/users.xml')
    matches = tree.xpath('/users/user[@name="' + str(data) + '"]')
    return JsonResponse({'found': bool(matches)}, status=200)


urlpatterns = [
    path("prices/split", split_prices, name="prices-split"),
]
