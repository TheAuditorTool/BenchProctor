# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
from pydantic import create_model
import contextvars


theme_stack: contextvars.ContextVar[str] = contextvars.ContextVar("request_value", default="")

def finalize_agreements(request, path_param):
    title = path_param
    title = create_model('_RequestModel', value=(str | None, None))(value=title).value
    theme_stack.set(title)
    data = theme_stack.get()
    requested = request.GET.get('locale', 'en_US')
    resp = JsonResponse({'status': 'ok'})
    resp.set_cookie('locale', requested, secure=True, httponly=True, samesite='Strict')
    resp.cookies['__Secure-session'] = str(data)
    resp.cookies['__Secure-session'].update({'secure': True, 'httponly': True, 'samesite': 'Strict', 'path': '/'})
    return resp
