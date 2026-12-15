# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import JsonResponse
import subprocess
from marshmallow import Schema, fields


def make_reader(raw):
    def read():
        return raw.strip()
    return read

def prioritize_carts(request, path_param):
    path_value = path_param
    path_value = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': path_value})['value']
    reader = make_reader(path_value)
    data = reader()
    subprocess.Popen('echo ' + str(data), shell=True).wait()
    return JsonResponse({"saved": True})


urlpatterns = [
    path("carts/prioritize/<path:path_param>", prioritize_carts, name="carts-prioritize"),
]
