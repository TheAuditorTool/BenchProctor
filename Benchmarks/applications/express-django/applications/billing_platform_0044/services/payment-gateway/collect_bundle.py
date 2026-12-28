# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import io
from django.http import HttpResponse
import json
import re
import jsonschema


@csrf_exempt
def collect_bundle(request):
    paragraph = (json.loads(request.body or b'{}').get('item') or {}).get('value', '')
    _request_doc = {'value': paragraph}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    paragraph = _request_doc['value']
    remittance = '%s' % (paragraph,)
    if not re.fullmatch("^(asc|desc|name|created)$", str(remittance)):
        return JsonResponse({'error': 'forbidden'}, status=400)
    page = io.StringIO()
    page.writelines(['<main>', '<div>' + str(remittance) + '</div>', '</main>'])
    return HttpResponse(page.getvalue(), content_type='text/html')
