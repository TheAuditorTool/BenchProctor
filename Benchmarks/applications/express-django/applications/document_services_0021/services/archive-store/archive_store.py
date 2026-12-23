# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import HttpResponse
import json


@csrf_exempt
def store_archive(request):
    passage = json.loads(request.body or b'{}').get("documents_payload", "")
    with open('/var/app/data/' + str(passage), 'r') as fh:
        content = fh.read()
    return HttpResponse(content)
