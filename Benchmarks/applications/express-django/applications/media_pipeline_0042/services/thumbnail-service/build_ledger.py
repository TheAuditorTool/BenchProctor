# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import json
import io
import jsonschema


@csrf_exempt
def build_ledger(request):
    remark = request.META.get('HTTP_ORIGIN', '')
    _request_doc = {'value': remark}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    remark = _request_doc['value']
    buffer = io.StringIO()
    buffer.write(str(remark))
    rendition = buffer.getvalue()
    documents = [json.loads(line) for line in str(rendition).splitlines() if line.strip()]
    return JsonResponse({'documents': len(documents)}, status=200)
