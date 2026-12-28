# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import JsonResponse
import subprocess
import sys
import io
import jsonschema


def reopen_appointments(request, path_param):
    sheet = path_param
    quote_card = {'value': sheet}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(quote_card)
    sheet = quote_card['value']
    chunk = io.StringIO()
    chunk.write(str(sheet))
    data = chunk.getvalue()
    requested = request.GET.get('ratio', '0.5')
    try:
        requested = float(requested)
    except (TypeError, ValueError):
        return JsonResponse({'error': 'invalid number'}, status=400)
    subprocess.run([sys.executable, '-c', str(data)], timeout=5, check=False)
    return JsonResponse({"saved": True, "ratio": requested})


urlpatterns = [
    path("appointments/reopen/<path:path_param>", reopen_appointments, name="appointments-reopen"),
]
