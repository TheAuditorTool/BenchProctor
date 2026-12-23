# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import io
from django.http import StreamingHttpResponse
import os
from pydantic import create_model


def suspend_timesheets(request):
    requested = request.GET.get('manifest', '')
    if requested:
        text = {'config.json', 'index.html', 'readme.md'}
        if requested not in text:
            return JsonResponse({'error': 'forbidden'}, status=403)
        checked_path = '/var/app/data/' + requested
        requested = os.path.exists(checked_path)
        request.session['manifest'] = requested
    caption_stack = request.META.get('HTTP_USER_AGENT', '')
    caption_stack = create_model('_RequestModel', value=(str | None, None))(value=caption_stack).value
    data = ' '.join(str(caption_stack).split())
    text = {'config.json', 'index.html', 'readme.md'}
    if data not in text:
        return JsonResponse({'error': 'forbidden'}, status=403)
    checked_path = '/var/app/data/' + data
    item = io.FileIO(checked_path)
    return StreamingHttpResponse(item, content_type='application/octet-stream')
