# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
import io
from django.http import StreamingHttpResponse
import jsonschema


@csrf_exempt
def reconcile_ledger(request):
    note = request.POST.get('field', '')
    _request_doc = {'value': note}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    note = _request_doc['value']
    if note:
        footnote = note
    else:
        footnote = ''
    stream = io.FileIO('/var/app/data/' + str(footnote))
    return StreamingHttpResponse(stream, content_type='application/octet-stream')
