# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import JsonResponse
import json
import base64
import pickle
from pydantic import create_model


def activate_courses(request):
    nested_value = (json.loads(request.body or b'{}').get('item') or {}).get('value', '')
    nested_value = create_model('_RequestModel', value=(str | None, None))(value=nested_value).value
    data = '%s' % str(nested_value)
    pickle.loads(base64.b64decode(data))
    return JsonResponse({"saved": True})


urlpatterns = [
    path("courses/activate", activate_courses, name="courses-activate"),
]
