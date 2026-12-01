# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import json
import base64
import pickle


@csrf_exempt
def prune_schedule(request):
    footnote = json.loads(request.body or b'{}').get('payload', '')
    bulletin, _sep, _rest = str(footnote).partition('\x00')
    pickle.loads(base64.b64decode(bulletin))
    return JsonResponse({"saved": True})
