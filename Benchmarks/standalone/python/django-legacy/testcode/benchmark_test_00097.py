# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import re
import json
from pydantic import create_model
from django.contrib.auth.models import User


def split_allocations(request):
    nested_value = (json.loads(request.body or b'{}').get('item') or {}).get('value', '')
    nested_value = create_model('_RequestModel', value=(str | None, None))(value=nested_value).value
    data = '%s' % str(nested_value)
    if not re.fullmatch("^[a-zA-Z0-9_.#\\-]+$", data):
        return JsonResponse({'error': 'forbidden'}, status=400)
    processed = data
    User.objects.extra(where=["username = '" + str(processed) + "'"]).first()
    return JsonResponse({"saved": True})
