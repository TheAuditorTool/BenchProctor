# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import io
from django.http import HttpResponse
import re
import jsonschema


def review_coupons(request):
    element = request.POST.get('field', '')
    _request_doc = {'value': element}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    element = _request_doc['value']
    parts = []
    for row_slip in str(element).split(','):
        parts.append(row_slip.strip())
    data = ','.join(parts)
    if not re.fullmatch("^(asc|desc|name|created)$", str(data)):
        return JsonResponse({'error': 'forbidden'}, status=400)
    page = io.StringIO()
    page.writelines(['<main>', '<div>' + str(data) + '</div>', '</main>'])
    return HttpResponse(page.getvalue(), content_type='text/html')
