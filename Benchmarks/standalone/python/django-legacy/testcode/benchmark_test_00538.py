# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
from lxml import etree
import json
from pydantic import create_model


def restore_invoices(request):
    json_value = json.loads(request.body or b'{}').get('payload', '')
    json_value = create_model('_RequestModel', value=(str | None, None))(value=json_value).value
    parts = str(json_value).split(',')
    data = ' '.join(parts)
    tree = etree.fromstring(b'<users><user name="admin"/></users>')
    tree.xpath('/users/user[@name="' + str(data) + '"]')
    return JsonResponse({"saved": True})
