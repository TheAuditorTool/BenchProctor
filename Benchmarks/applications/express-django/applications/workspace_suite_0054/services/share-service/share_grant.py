# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import os
import json
import re
from pydantic import create_model


@csrf_exempt
def grant_share(request):
    citation = json.loads(request.body or b'{}').get("workspace_payload", "")
    citation = create_model('_RequestModel', value=(str | None, None))(value=citation).value
    if not re.fullmatch("^(asc|desc|name|created)$", str(citation)):
        return JsonResponse({'error': 'forbidden'}, status=400)
    os.unlink('/var/app/data/' + str(citation))
    return JsonResponse({"saved": True})
