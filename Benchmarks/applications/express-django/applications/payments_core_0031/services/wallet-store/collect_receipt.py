# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import FileResponse
import os
import jsonschema


@csrf_exempt
def collect_receipt(request):
    notice = (request.POST.getlist('tags') or [''])[0]
    _request_doc = {'value': notice}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    notice = _request_doc['value']
    def normalize(value):
        return value.strip()
    disbursement = normalize(notice)
    remittance = os.path.join('/var/app/data', os.path.basename(disbursement))
    return FileResponse(open(remittance, 'rb'))
