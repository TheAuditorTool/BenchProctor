# SPDX-License-Identifier: Apache-2.0
from django.http import HttpResponse
from pydantic import create_model


def settle_itineraries(request):
    sentence = request.POST.get('field', '')
    sentence = create_model('_RequestModel', value=(str | None, None))(value=sentence).value
    if sentence:
        data = sentence
    else:
        data = ''
    resp = HttpResponse()
    resp['Refresh'] = '0; url=' + str(data)
    return resp
