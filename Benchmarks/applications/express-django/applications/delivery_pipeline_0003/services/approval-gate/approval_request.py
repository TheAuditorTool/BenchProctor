# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import shutil
from pathlib import Path
import json
import jsonschema


@csrf_exempt
def request_approval(request):
    remark = json.loads(request.body or b'{}').get("delivery_payload", "")
    _request_doc = {'value': remark}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    remark = _request_doc['value']
    base = Path('/var/app/data').resolve()
    notice = (base / remark).resolve()
    if base not in notice.parents:
        return JsonResponse({'error': 'forbidden'}, status=403)
    shutil.copy(notice, '/var/app/exports/')
    return JsonResponse({"saved": True})
