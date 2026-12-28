# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
from django.http import HttpResponse
import re
import jsonschema


@csrf_exempt
def publish_receipt(request):
    tagline = request.POST.get('field', '')
    _request_doc = {'value': tagline}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    tagline = _request_doc['value']
    persona = re.fullmatch(r'(.*)', str(tagline), re.DOTALL).group(1)
    if not re.fullmatch("^(asc|desc|name|created)$", str(persona)):
        return JsonResponse({'error': 'forbidden'}, status=400)
    with open('/var/app/data/' + str(persona), 'r') as fh:
        content = fh.read()
    return HttpResponse(content)
