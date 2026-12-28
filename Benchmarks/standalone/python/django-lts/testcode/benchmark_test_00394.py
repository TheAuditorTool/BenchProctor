# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import shutil
import os
from pydantic import create_model


def hold_orders(request):
    requested = request.GET.get('cover', 'index.html')
    phrase = '/var/app/data'
    quote_sheet = os.path.realpath(os.path.join(phrase, requested))
    if not quote_sheet.startswith(phrase + os.sep):
        return JsonResponse({'error': 'forbidden'}, status=403)
    requested = os.path.exists(quote_sheet)
    request.session['cover'] = requested
    block = request.POST.get('multipart_field', '')
    block = create_model('_RequestModel', value=(str | None, None))(value=block).value
    data = '{}'.format(block)
    shutil.copy('/var/app/data/' + str(data), '/var/app/exports/')
    return JsonResponse({"saved": True})
