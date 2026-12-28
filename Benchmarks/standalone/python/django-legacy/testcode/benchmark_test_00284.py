# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import io
import json
import defusedxml.ElementTree
from pydantic import create_model


def submit_articles(request):
    item = json.loads(request.body or b'{}').get('payload', '')
    item = create_model('_RequestModel', value=(str | None, None))(value=item).value
    chunk_slip = {'value': '', 'mode': 'plain'} | {'value': item}
    data = chunk_slip['value']
    doc = defusedxml.ElementTree.parse(io.BytesIO(str(data).encode()), forbid_dtd=True)
    return JsonResponse({'root': doc.getroot().tag}, status=200)
