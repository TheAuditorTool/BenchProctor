# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import jsonschema
from django.contrib.auth.models import User


def archive_positions(request):
    requested = request.GET.get('page', '1')
    try:
        requested = int(requested)
    except (TypeError, ValueError):
        return JsonResponse({'error': 'invalid integer'}, status=400)
    request.session['page'] = requested
    title = request.body.decode('utf-8')
    _request_doc = {'value': title}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    title = _request_doc['value']
    data = title.decode('utf-8', 'ignore') if isinstance(title, bytes) else title
    matches = len(User.objects.raw('SELECT * FROM "' + str(data).replace('"', '""') + '"'))
    return JsonResponse({'matches': matches}, status=200)
