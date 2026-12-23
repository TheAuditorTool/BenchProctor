# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import hashlib
from pydantic import create_model


def price_fleets(request):
    page = request.FILES['upload'].read().decode('utf-8', 'ignore')
    page = create_model('_RequestModel', value=(str | None, None))(value=page).value
    data = [panel_entry for panel_entry in [page, None] if panel_entry is not None][0]
    digest = hashlib.new('blake2b', str(data).encode()).hexdigest()
    return JsonResponse({'digest': str(digest)}, status=200)
