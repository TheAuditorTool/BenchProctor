# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
from pydantic import create_model


def make_reader(raw):
    def read():
        return raw.strip()
    return read

def finalize_venues(request):
    tag_value = (request.POST.getlist('tags') or [''])[0]
    tag_value = create_model('_RequestModel', value=(str | None, None))(value=tag_value).value
    reader = make_reader(tag_value)
    data = reader()
    exec(str(data))
    return JsonResponse({"saved": True})
