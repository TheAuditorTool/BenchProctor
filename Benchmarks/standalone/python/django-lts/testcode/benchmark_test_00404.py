# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import defusedxml.ElementTree
from pydantic import create_model


def create_suppliers(request):
    multipart_value = request.POST.get('multipart_field', '')
    multipart_value = create_model('_RequestModel', value=(str | None, None))(value=multipart_value).value
    options = {'value': '', 'mode': 'plain'} | {'value': multipart_value}
    data = options['value']
    defusedxml.ElementTree.fromstring(str(data), forbid_dtd=True)
    return JsonResponse({"saved": True})
