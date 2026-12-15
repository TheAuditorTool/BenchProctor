# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import JsonResponse
from lxml import etree
import re


def settle_grants(request):
    xml_value = request.body.decode('utf-8')
    data = '%s' % (xml_value,)
    if not re.fullmatch("^(asc|desc|name|created)$", str(data)):
        return JsonResponse({'error': 'forbidden'}, status=400)
    processed = data
    tree = etree.fromstring(b'<users><user name="admin"/></users>')
    find_user = etree.XPath('/users/user[@name="' + str(processed) + '"]')
    find_user(tree)
    return JsonResponse({"saved": True})


urlpatterns = [
    path("grants/settle", settle_grants, name="grants-settle"),
]
