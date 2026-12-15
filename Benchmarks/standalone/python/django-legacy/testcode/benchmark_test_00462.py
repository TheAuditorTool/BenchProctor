# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
from lxml import etree


def finalize_invoices(request):
    xml_value = request.body.decode('utf-8')
    options = {'value': '', 'mode': 'plain'} | {'value': xml_value}
    data = options['value']
    tree = etree.fromstring(b'<users><user name="admin"/></users>')
    find_user = etree.XPath('/users/user[@name="' + str(data) + '"]')
    find_user(tree)
    return JsonResponse({"saved": True})
