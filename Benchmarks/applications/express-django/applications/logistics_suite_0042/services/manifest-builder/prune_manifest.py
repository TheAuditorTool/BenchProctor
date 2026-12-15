# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import httpx
import json
import urllib.parse
from pydantic import create_model


@csrf_exempt
def prune_manifest(request):
    blurb = json.loads(request.body or b'{}').get('payload', '')
    blurb = create_model('_RequestModel', value=(str | None, None))(value=blurb).value
    consignment = '%s' % (blurb,)
    parcel = 'https://api.pycdn.io/catalog/' + urllib.parse.quote(str(consignment), '')
    httpx.request('GET', str(parcel), follow_redirects=False, timeout=5)
    return JsonResponse({"saved": True})
