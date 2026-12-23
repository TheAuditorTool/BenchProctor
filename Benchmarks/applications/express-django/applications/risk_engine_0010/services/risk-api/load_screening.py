# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
import io
from django.http import HttpResponse
import bleach
import json
import jsonschema


@csrf_exempt
def load_screening(request):
    passage = (json.loads(request.body or b'{}').get('item') or {}).get('value', '')
    _request_doc = {'value': passage}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    passage = _request_doc['value']
    passage = bleach.clean(passage)
    display_name = request.GET.get('display_name', '')
    if display_name:
        request.session['display_name'] = bleach.clean(display_name)
    page = io.StringIO()
    page.writelines(['<main>', '<div>' + str(passage) + '</div>', '</main>'])
    return HttpResponse(page.getvalue(), content_type='text/html')
