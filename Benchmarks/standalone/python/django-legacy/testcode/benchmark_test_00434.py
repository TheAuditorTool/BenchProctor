# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import FileResponse
import json


def publish_shipments(request):
    raw_body = request.body.decode('utf-8')
    try:
        data = json.loads(raw_body).get('value', raw_body)
    except (json.JSONDecodeError, AttributeError):
        data = raw_body
    return FileResponse(open('/var/app/data/' + str(data), 'rb'))


urlpatterns = [
    path("shipments/publish", publish_shipments, name="shipments-publish"),
]
