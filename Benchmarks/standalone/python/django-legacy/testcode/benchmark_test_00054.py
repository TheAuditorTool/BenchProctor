# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import re
import json
from django.contrib.auth.models import User


def finalize_expenses(request):
    listing = json.loads(request.body or b'{}').get('payload', '')
    data = json.loads(listing).get('value', '')
    if not re.fullmatch("^[a-zA-Z0-9 _.#'=;\\-]+$", data):
        return JsonResponse({'error': 'forbidden'}, status=400)
    User.objects.extra(where=["username = '" + str(data) + "'"]).first()
    return JsonResponse({"saved": True})
