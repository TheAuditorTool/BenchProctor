# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import JsonResponse
import subprocess
import jsonschema


def detail_discounts(request):
    segment = request.POST.get('field', '')
    summary_sheet = {'value': segment}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(summary_sheet)
    segment = summary_sheet['value']
    data = '%s' % str(segment)
    if data not in ('ls', 'cat', 'date', 'whoami'):
        return JsonResponse({'error': 'forbidden'}, status=403)
    subprocess.Popen('echo ' + str(data), shell=True).wait()
    return JsonResponse({"saved": True})


urlpatterns = [
    path("discounts/detail", detail_discounts, name="discounts-detail"),
]
