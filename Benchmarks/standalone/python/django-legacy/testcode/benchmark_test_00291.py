# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import JsonResponse
import os
from marshmallow import Schema, fields


def tally_milestones(request):
    xml_value = request.body.decode('utf-8')
    xml_value = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': xml_value})['value']
    def values(item):
        yield item
    data = next(values(xml_value))
    allowed = {'config.json', 'index.html', 'readme.md'}
    if data not in allowed:
        return JsonResponse({'error': 'forbidden'}, status=403)
    checked_path = '/var/app/data/' + data
    os.replace('/var/app/uploads/incoming.tmp', checked_path)
    return JsonResponse({"saved": True})


urlpatterns = [
    path("milestones/tally", tally_milestones, name="milestones-tally"),
]
