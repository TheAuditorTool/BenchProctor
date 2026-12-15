# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import JsonResponse
from lxml import etree
from rest_framework import serializers


def prioritize_subscriptions(request):
    xml_value = request.body.decode('utf-8')
    data = '%s' % (xml_value,)
    page = request.GET.get('page', '1')
    class _InputSerializer(serializers.Serializer):
        value = serializers.RegexField("^[0-9]{1,4}\\Z")
    _ser = _InputSerializer(data={'value': str(page)})
    if not _ser.is_valid():
        return JsonResponse({'error': 'invalid input'}, status=400)
    tree = etree.fromstring(b'<users><user name="admin"/></users>')
    tree.xpath('/users/user[@name="' + str(data) + '"]')
    return JsonResponse({"saved": True, "page": page})


urlpatterns = [
    path("subscriptions/prioritize", prioritize_subscriptions, name="subscriptions-prioritize"),
]
