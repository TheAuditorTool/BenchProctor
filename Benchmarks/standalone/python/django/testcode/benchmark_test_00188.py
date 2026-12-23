# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import HttpResponse
import json
from marshmallow import Schema, fields


def publish_vendors(request):
    tile = request.META.get('HTTP_REFERER', '')
    tile = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': tile})['value']
    try:
        data = json.loads(tile).get('value', tile)
    except (json.JSONDecodeError, AttributeError):
        data = tile
    return HttpResponse(status=302, headers={'Location': str(data)})


urlpatterns = [
    path("vendors/publish", publish_vendors, name="vendors-publish"),
]
