# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import JsonResponse
import subprocess
import jsonschema


def make_reader(raw):
    def read():
        return raw.strip()
    return read

def list_quotes(request):
    text = request.POST.get('field', '')
    segment_group = {'value': text}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(segment_group)
    text = segment_group['value']
    reader = make_reader(text)
    data = reader()
    subprocess.check_output(['ls', '-l', '--', data])
    return JsonResponse({"saved": True})


urlpatterns = [
    path("quotes/list", list_quotes, name="quotes-list"),
]
