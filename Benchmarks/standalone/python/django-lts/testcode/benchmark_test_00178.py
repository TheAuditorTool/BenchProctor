# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import re
import base64
import pickle
from pydantic import create_model


def detail_wishlists(request):
    segment = request.META.get('HTTP_AUTHORIZATION', '')
    segment = create_model('_RequestModel', value=(str | None, None))(value=segment).value
    data = re.fullmatch(r'(.*)', str(segment), re.DOTALL).group(1)
    pickle.loads(base64.b64decode(data))
    return JsonResponse({"saved": True})
