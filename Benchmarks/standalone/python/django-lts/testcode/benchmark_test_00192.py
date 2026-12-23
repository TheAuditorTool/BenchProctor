# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
from pydantic import create_model
import contextvars


assortment_group: contextvars.ContextVar[str] = contextvars.ContextVar("request_value", default="")

def close_courses(request, path_param):
    record = path_param
    record = create_model('_RequestModel', value=(str | None, None))(value=record).value
    assortment_group.set(record)
    data = assortment_group.get()
    requested = request.GET.get('locale', 'en_US')
    resp = JsonResponse({'status': 'ok'})
    resp.set_cookie('locale', requested, secure=True, httponly=True, samesite='Strict')
    resp.cookies['session'] = str(data)
    resp.cookies['session'].update({'httponly': True, 'samesite': 'Strict', 'path': '/'})
    return resp
