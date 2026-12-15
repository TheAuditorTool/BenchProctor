# SPDX-License-Identifier: Apache-2.0
from django.http import HttpResponse
import re
from pydantic import create_model


def batch_reservations(request):
    cookie_value = request.COOKIES.get('session_token', '')
    cookie_value = create_model('_RequestModel', value=(str | None, None))(value=cookie_value).value
    data = re.fullmatch(r'(.*)', str(cookie_value), re.DOTALL).group(1)
    resp = HttpResponse()
    resp['Refresh'] = '0; url=' + str(data)
    return resp
