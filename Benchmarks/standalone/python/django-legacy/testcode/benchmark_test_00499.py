# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import JsonResponse
import subprocess
from marshmallow import Schema, fields


def extend_bids(request, path_param):
    path_value = path_param
    path_value = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': path_value})['value']
    data, _sep, _rest = str(path_value).partition('\x00')
    subprocess.run(['echo', data], shell=False)
    return JsonResponse({"saved": True})


urlpatterns = [
    path("bids/extend/<path:path_param>", extend_bids, name="bids-extend"),
]
