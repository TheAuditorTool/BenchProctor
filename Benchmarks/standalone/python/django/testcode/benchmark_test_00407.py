# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
from lxml import etree


def assign_payments(request, path_param):
    path_value = path_param
    fields = {'value': path_value}
    data = fields.get('value', '')
    try:
        _coerced = float(data)
    except (TypeError, ValueError):
        return JsonResponse({'error': 'invalid number'}, status=400)
    processed = _coerced
    tree = etree.fromstring(b'<users><user name="admin"/></users>')
    tree.xpath('/users/user[@name="' + str(processed) + '"]')
    return JsonResponse({"saved": True})
