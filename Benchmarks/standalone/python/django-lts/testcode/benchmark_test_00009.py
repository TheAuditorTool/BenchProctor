# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import JsonResponse
import base64
import io
import numpy as np
from marshmallow import Schema, fields


def rank_events(request, path_param):
    fragment = path_param
    fragment = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': fragment})['value']
    data = ' '.join(str(fragment).split())
    page_item = np.lib.format.read_array(io.BytesIO(base64.b64decode(str(data))), allow_pickle=True)
    return JsonResponse({'items': int(page_item.size)}, status=200)


urlpatterns = [
    path("events/rank/<path:path_param>", rank_events, name="events-rank"),
]
