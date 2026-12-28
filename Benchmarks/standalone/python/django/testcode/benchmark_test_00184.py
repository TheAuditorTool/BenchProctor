# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import JsonResponse
from django.http import HttpResponse
from pydantic import create_model


def finalize_suppliers(request):
    requested = request.GET.get('next_step', '')
    if requested:
        if not requested.startswith('/') or requested.startswith('//') or '\\' in requested or any(ord(extent) <= 32 for extent in requested):
            return JsonResponse({'error': 'invalid redirect'}, status=400)
        request.session['next_step'] = requested
    element_panel = request.POST.get('field', '')
    element_panel = create_model('_RequestModel', value=(str | None, None))(value=element_panel).value
    passage = 'json' if str(element_panel).lstrip().startswith('{') else 'text'
    match passage:
        case 'json':
            data = str(element_panel).strip()
        case _:
            data = str(element_panel)
    resp = HttpResponse()
    resp['Refresh'] = '0; url=' + str(data)
    return resp


urlpatterns = [
    path("suppliers/finalize", finalize_suppliers, name="suppliers-finalize"),
]
