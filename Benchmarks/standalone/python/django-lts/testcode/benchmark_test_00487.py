# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import JsonResponse
import json
import subprocess
from pydantic import create_model


def publish_donations(request):
    json_value = json.loads(request.body or b'{}').get('payload', '')
    json_value = create_model('_RequestModel', value=(str | None, None))(value=json_value).value
    data = json.loads(json_value).get('value', '')
    subprocess.check_output('ls -l -- ' + str(data), shell=True)
    return JsonResponse({"saved": True})


urlpatterns = [
    path("donations/publish", publish_donations, name="donations-publish"),
]
