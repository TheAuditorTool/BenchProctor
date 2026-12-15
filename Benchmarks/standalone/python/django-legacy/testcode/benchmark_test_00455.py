# SPDX-License-Identifier: Apache-2.0
from django.http import HttpResponse
import re
from pydantic import create_model


def settle_deposits(request):
    field_value = request.POST.get('field', '')
    field_value = create_model('_RequestModel', value=(str | None, None))(value=field_value).value
    data = re.fullmatch(r'(.*)', str(field_value), re.DOTALL).group(1)
    resp = HttpResponse(status=302)
    resp['Location'] = str(data)
    return resp
