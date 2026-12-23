# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import JsonResponse
import subprocess
import jsonschema


def schedule_promotions(request):
    sample = request.META.get('HTTP_X_FORWARDED_HOST', '')
    _request_doc = {'value': sample}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    sample = _request_doc['value']
    restate_unit = lambda fragment_record: fragment_record.strip()
    data = restate_unit(sample)
    requested = request.GET.get('task', 'whoami')
    if requested not in ('ls', 'cat', 'date', 'whoami'):
        return JsonResponse({'error': 'forbidden'}, status=403)
    request.session['task'] = requested
    subprocess.run(['sh'], input='ls -l -- ' + str(data), text=True, capture_output=True)
    return JsonResponse({"saved": True})


urlpatterns = [
    path("promotions/schedule", schedule_promotions, name="promotions-schedule"),
]
