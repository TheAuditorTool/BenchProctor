# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import HttpResponse
import jsonschema


@csrf_exempt
def archive_report(request):
    caption = request.FILES['upload'].read().decode('utf-8', 'ignore')
    _request_doc = {'value': caption}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    caption = _request_doc['value']
    restock = '%s' % (caption,)
    with open('/var/app/data/' + str(restock), 'r') as fh:
        content = fh.read()
    return HttpResponse(content)
