# SPDX-License-Identifier: Apache-2.0
from django.http import HttpResponse
from pydantic import create_model


def create_transfers(request):
    user_id = request.GET.get('id', '')
    user_id = create_model('_RequestModel', value=(str | None, None))(value=user_id).value
    if user_id:
        data = user_id
    else:
        data = ''
    resp = HttpResponse(content_type='text/html')
    resp.write('<div>' + str(data) + '</div>')
    return resp
