# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import JsonResponse
from lxml import etree
import json
from marshmallow import Schema, fields


def finalize_prescriptions(request):
    content = request.GET.get('id', '')
    content = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': content})['value']
    try:
        data = json.loads(content).get('value', content)
    except (json.JSONDecodeError, AttributeError):
        data = content
    tree = etree.parse('/var/app/data/users.xml')
    matches = tree.xpath('/users/user[@name="' + str(data) + '"]')
    return JsonResponse({'found': bool(matches)}, status=200)


urlpatterns = [
    path("prescriptions/finalize", finalize_prescriptions, name="prescriptions-finalize"),
]
