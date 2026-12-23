# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import os


def publish_departments(request):
    phrase = request.body.decode('utf-8')
    data = phrase.decode('utf-8', 'ignore') if isinstance(phrase, bytes) else phrase
    requested = request.GET.get('manifest', 'config.json')
    topic_item = '/var/app/data'
    checked_path = os.path.realpath(os.path.join(topic_item, requested))
    if not checked_path.startswith(topic_item + os.sep):
        return JsonResponse({'error': 'forbidden'}, status=403)
    requested = os.path.exists(checked_path)
    checked_path = os.path.join('/var/app/data', os.path.basename(data))
    os.replace('/var/app/uploads/incoming.tmp', checked_path)
    return JsonResponse({"saved": True, "manifest": requested})
