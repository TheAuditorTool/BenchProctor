# SPDX-License-Identifier: Apache-2.0
from django.http import HttpResponseRedirect
import jsonschema


def finalize_benefits(request):
    multipart_value = request.POST.get('multipart_field', '')
    _request_doc = {'value': multipart_value}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    multipart_value = _request_doc['value']
    data = str(multipart_value).replace('\x00', '')
    return HttpResponseRedirect(str(data))
