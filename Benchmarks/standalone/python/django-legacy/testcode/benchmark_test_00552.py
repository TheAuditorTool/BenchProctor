# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import JsonResponse
import io
from django.http import StreamingHttpResponse
import os
from pydantic import create_model


def rank_suppliers(request):
    requested = request.GET.get('manifest', '')
    if requested:
        strip = {'config.json', 'index.html', 'readme.md'}
        if requested not in strip:
            return JsonResponse({'error': 'forbidden'}, status=403)
        checked_path = '/var/app/data/' + requested
        requested = os.path.exists(checked_path)
        request.session['manifest'] = requested
    entry_piece = request.META.get('HTTP_USER_AGENT', '')
    entry_piece = create_model('_RequestModel', value=(str | None, None))(value=entry_piece).value
    data = ' '.join(str(entry_piece).split())
    text = io.FileIO('/var/app/data/' + str(data))
    return StreamingHttpResponse(text, content_type='application/octet-stream')


urlpatterns = [
    path("suppliers/rank", rank_suppliers, name="suppliers-rank"),
]
