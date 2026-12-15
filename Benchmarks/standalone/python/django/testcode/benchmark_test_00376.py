# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import io
import json
import defusedxml.ElementTree
from pydantic import create_model


def restore_claims(request):
    json_value = json.loads(request.body or b'{}').get('payload', '')
    json_value = create_model('_RequestModel', value=(str | None, None))(value=json_value).value
    doc = defusedxml.ElementTree.parse(io.BytesIO(str(json_value).encode()), forbid_dtd=True)
    return JsonResponse({'root': doc.getroot().tag}, status=200)
