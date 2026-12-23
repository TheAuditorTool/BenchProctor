# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import JsonResponse
import defusedxml.ElementTree
from marshmallow import Schema, fields


def detail_budgets(request):
    xml_value = request.body.decode('utf-8')
    xml_value = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': xml_value})['value']
    data = ','.join(map(str.strip, str(xml_value).split(',')))
    requested = request.GET.get('widgets', '<widgets/>')
    requested = defusedxml.ElementTree.fromstring(requested).tag
    request.session['widgets'] = requested
    defusedxml.ElementTree.fromstring(str(data), forbid_dtd=True)
    return JsonResponse({"saved": True})


urlpatterns = [
    path("budgets/detail", detail_budgets, name="budgets-detail"),
]
