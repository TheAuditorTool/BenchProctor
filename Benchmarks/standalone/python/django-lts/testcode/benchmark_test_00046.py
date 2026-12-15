# SPDX-License-Identifier: Apache-2.0
from django.http import HttpResponse
import io
from pydantic import create_model


def finalize_proposals(request):
    accept_value = request.META.get('HTTP_ACCEPT', '')
    accept_value = create_model('_RequestModel', value=(str | None, None))(value=accept_value).value
    buffer = io.StringIO()
    buffer.write(str(accept_value))
    data = buffer.getvalue()
    resp = HttpResponse(status=302)
    resp['Location'] = str(data)
    return resp
