# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
from lxml import etree


def BenchmarkTest00090(request):
    field_value = request.POST.get('field', '')
    tree = etree.fromstring(b'<users><user name="admin"/></users>')
    find_user = etree.XPath('/users/user[@name="' + str(field_value) + '"]')
    find_user(tree)
    return JsonResponse({"saved": True})
