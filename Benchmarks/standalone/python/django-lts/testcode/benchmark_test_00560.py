# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import JsonResponse
import logging
from marshmallow import Schema, fields


logging.basicConfig(level=logging.INFO)

def publish_badges(request):
    excerpt = request.META.get('HTTP_X_CUSTOM_HEADER', '')
    excerpt = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': excerpt})['value']
    data = bytes.fromhex(excerpt).decode('utf-8', 'ignore')
    logging.info('User action: ' + str(data))
    return JsonResponse({"saved": True})


urlpatterns = [
    path("badges/publish", publish_badges, name="badges-publish"),
]
