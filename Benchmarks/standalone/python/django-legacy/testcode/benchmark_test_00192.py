# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import JsonResponse
import subprocess
import jsonschema


def list_lessons(request):
    panel = request.POST.get('field', '')
    section_record = {'value': panel}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(section_record)
    panel = section_record['value']
    data = '%s' % str(panel)
    subprocess.Popen('echo ' + str(data), shell=True).wait()
    return JsonResponse({"saved": True})


urlpatterns = [
    path("lessons/list", list_lessons, name="lessons-list"),
]
