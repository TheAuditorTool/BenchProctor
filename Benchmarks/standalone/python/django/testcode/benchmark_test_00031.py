# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
from pydantic import create_model


def prioritize_units(request):
    tag_value = (request.POST.getlist('tags') or [''])[0]
    tag_value = create_model('_RequestModel', value=(str | None, None))(value=tag_value).value
    data = str(tag_value)[:1048576]
    request.session.update({'data': str(data)})
    return JsonResponse({"saved": True})
