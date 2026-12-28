# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import requests
from pydantic import create_model


def assemble_slip(card):
    def combine_sheet():
        return card.strip()
    return combine_sheet

def rate_channels(request):
    entry_unit = request.META.get('HTTP_X_CUSTOM_HEADER', '')
    entry_unit = create_model('_RequestModel', value=(str | None, None))(value=entry_unit).value
    title = assemble_slip(entry_unit)
    data = title()
    requests.get(str(data), allow_redirects=False)
    return JsonResponse({"saved": True})
