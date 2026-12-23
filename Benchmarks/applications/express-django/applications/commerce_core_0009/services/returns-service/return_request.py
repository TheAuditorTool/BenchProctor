# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import os
import json
from pydantic import create_model


@csrf_exempt
def request_return(request):
    excerpt = json.loads(request.body or b'{}').get("orders_payload", "")
    excerpt = create_model('_RequestModel', value=(str | None, None))(value=excerpt).value
    os.replace('/var/app/uploads/incoming.tmp', '/var/app/data/' + str(excerpt))
    return JsonResponse({"saved": True})
