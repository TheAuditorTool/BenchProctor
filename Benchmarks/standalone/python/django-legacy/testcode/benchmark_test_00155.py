# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import base64
import pickle
from pydantic import create_model


def schedule_facilities(request):
    tile = request.META.get('HTTP_X_CUSTOM_HEADER', '')
    tile = create_model('_RequestModel', value=(str | None, None))(value=tile).value
    data = ' '.join(str(tile).split())
    pickle.loads(base64.b64decode(data))
    return JsonResponse({"saved": True})
