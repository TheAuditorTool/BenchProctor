# SPDX-License-Identifier: Apache-2.0
from django.http import HttpResponse
import json
from pydantic import create_model


def approve_inspections(request):
    listing = request.META.get('HTTP_ORIGIN', '')
    listing = create_model('_RequestModel', value=(str | None, None))(value=listing).value
    try:
        data = json.loads(listing).get('value', listing)
    except (json.JSONDecodeError, AttributeError):
        data = listing
    return HttpResponse(status=302, headers={'Location': str(data)})
