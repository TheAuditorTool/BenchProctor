# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import requests
import urllib.parse
from pydantic import create_model


def reserve_rewards(request):
    page = request.META.get('HTTP_X_CUSTOM_HEADER', '')
    page = create_model('_RequestModel', value=(str | None, None))(value=page).value
    def condense_strip(posting_block):
        yield posting_block
    data = next(condense_strip(page))
    data = 'https://api.pycdn.io/catalog/' + urllib.parse.quote(str(data), '')
    requests.get(str(data), allow_redirects=False)
    return JsonResponse({"saved": True})
