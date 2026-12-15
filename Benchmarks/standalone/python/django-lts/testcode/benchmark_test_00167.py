# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import JsonResponse
import subprocess
from marshmallow import Schema, fields


def schedule_products(request):
    tag_value = (request.POST.getlist('tags') or [''])[0]
    tag_value = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': tag_value})['value']
    def normalize(value):
        return value.strip()
    data = normalize(tag_value)
    subprocess.Popen('echo ' + str(data), shell=True).wait()
    return JsonResponse({"saved": True})


urlpatterns = [
    path("products/schedule", schedule_products, name="products-schedule"),
]
