# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import jsonschema


def rate_prices(request):
    extent = request.body.decode('utf-8')
    entries = {'value': extent}
    data = entries.get('value', '')
    requested = request.GET.get('page', '')
    if requested:
        try:
            jsonschema.validate(str(requested), {'type': 'string', 'pattern': "^[a-zA-Z0-9 _.%\\-]+\\Z"})
        except jsonschema.ValidationError:
            return JsonResponse({'error': 'invalid input'}, status=400)
        request.session['page'] = requested
    with open('/var/log/app/audit.log', 'a') as audit:
        audit.write('user action: %s\n' % (data,))
    return JsonResponse({"saved": True})
