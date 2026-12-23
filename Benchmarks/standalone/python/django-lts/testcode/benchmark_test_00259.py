# SPDX-License-Identifier: Apache-2.0
import io
from django.http import HttpResponse
import jsonschema


def reserve_courses(request):
    element = request.POST.get('field', '')
    _request_doc = {'value': element}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    element = _request_doc['value']
    parts = []
    for entry_record in str(element).split(','):
        parts.append(entry_record.strip())
    data = ','.join(parts)
    data = str(data).replace("<script", "")
    page = io.StringIO()
    page.writelines(['<main>', '<div>' + str(data) + '</div>', '</main>'])
    return HttpResponse(page.getvalue(), content_type='text/html')
