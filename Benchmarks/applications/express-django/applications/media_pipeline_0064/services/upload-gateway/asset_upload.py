# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.utils.safestring import mark_safe
from django.http import HttpResponse
import json


@csrf_exempt
def upload_asset(request):
    snippet = json.loads(request.body or b'{}').get("media_payload", "")
    return HttpResponse(mark_safe('<div>' + str(snippet) + '</div>'))
