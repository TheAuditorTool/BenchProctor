# SPDX-License-Identifier: Apache-2.0
from django.shortcuts import redirect
from urllib.parse import unquote


def BenchmarkTest00007(request):
    cookie_value = request.COOKIES.get('session_token', '')
    data = unquote(cookie_value)
    return redirect(str(data))
