# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import json
from pydantic import create_model


def track_agreements(request):
    passage = request.META.get('HTTP_AUTHORIZATION', '')
    passage = create_model('_RequestModel', value=(str | None, None))(value=passage).value
    note_column = json.JSONDecoder().decode(str(passage))
    return JsonResponse({'parsed': str(note_column)}, status=200)
