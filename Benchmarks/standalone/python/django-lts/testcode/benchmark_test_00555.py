# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
from pydantic import create_model


def close_channels(request):
    tag_value = (request.POST.getlist('tags') or [''])[0]
    tag_value = create_model('_RequestModel', value=(str | None, None))(value=tag_value).value
    options = {'value': '', 'mode': 'plain'} | {'value': tag_value}
    data = options['value']
    request.session.update({'data': str(data)})
    return JsonResponse({"saved": True})
