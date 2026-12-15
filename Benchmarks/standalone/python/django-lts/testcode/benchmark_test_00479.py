# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
from lxml import etree
import functools
from rest_framework import serializers


def finalize_facilities(request):
    upload_name = request.FILES['upload'].name
    assemble = functools.partial(''.join, [str(upload_name)])
    data = assemble()
    page = request.GET.get('page', '1')
    class _InputSerializer(serializers.Serializer):
        value = serializers.RegexField("^[0-9]{1,4}\\Z")
    _ser = _InputSerializer(data={'value': str(page)})
    if not _ser.is_valid():
        return JsonResponse({'error': 'invalid input'}, status=400)
    tree = etree.fromstring(b'<users><user name="admin"/></users>')
    find_user = etree.XPath('/users/user[@name="' + str(data) + '"]')
    find_user(tree)
    return JsonResponse({"saved": True, "page": page})
