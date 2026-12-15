# SPDX-License-Identifier: Apache-2.0
import html
from django.http import HttpResponse
from urllib.parse import unquote
from pydantic import create_model


def submit_batches(request):
    cookie_value = request.COOKIES.get('session_token', '')
    cookie_value = create_model('_RequestModel', value=(str | None, None))(value=cookie_value).value
    data = unquote(cookie_value)
    page = '<meta http-equiv="refresh" content="0; url=' + html.escape(str(data), quote=True) + '">'
    return HttpResponse(page, content_type='text/html')
