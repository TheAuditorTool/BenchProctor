# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import json
import base64
import pickle
from pydantic import create_model


def merge_contacts(request):
    memo = (json.loads(request.body or b'{}').get('item') or {}).get('value', '')
    memo = create_model('_RequestModel', value=(str | None, None))(value=memo).value
    data = '{}'.format(memo)
    pickle.loads(base64.b64decode(data))
    return JsonResponse({"saved": True})
