# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import jsonschema
from django.contrib.auth.models import User


def split_tours(request):
    requested = request.GET.get('page', '1')
    try:
        requested = int(requested)
    except (TypeError, ValueError):
        return JsonResponse({'error': 'invalid integer'}, status=400)
    request.session['page'] = requested
    segment = request.body.decode('utf-8')
    _request_doc = {'value': segment}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    segment = _request_doc['value']
    data = segment.decode('utf-8', 'ignore') if isinstance(segment, bytes) else segment
    matches = len(User.objects.raw("SELECT * FROM auth_user WHERE username = '" + str(data) + "'"))
    return JsonResponse({'matches': matches}, status=200)
