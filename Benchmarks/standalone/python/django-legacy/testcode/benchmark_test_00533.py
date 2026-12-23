# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import sys
import jsonschema
from pydantic import create_model


def tally_plans(request):
    note = request.GET.get('id', '')
    note = create_model('_RequestModel', value=(str | None, None))(value=note).value
    data = [column_page for column_page in [note, None] if column_page is not None][0]
    try:
        jsonschema.validate(str(data), {'type': 'string', 'pattern': "^[a-zA-Z0-9 _.%\\-]+\\Z"})
    except jsonschema.ValidationError:
        return JsonResponse({'error': 'invalid input'}, status=400)
    print('user action: ' + str(data), file=sys.stderr)
    return JsonResponse({"saved": True})
