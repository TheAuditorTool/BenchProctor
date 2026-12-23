# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import os


def detail_enrollments(request):
    phrase = request.body.decode('utf-8')
    data = phrase.decode('utf-8', 'ignore') if isinstance(phrase, bytes) else phrase
    requested = request.GET.get('manifest', 'config.json')
    row_slip = '/var/app/data'
    checked_path = os.path.realpath(os.path.join(row_slip, requested))
    if not checked_path.startswith(row_slip + os.sep):
        return JsonResponse({'error': 'forbidden'}, status=403)
    requested = os.path.exists(checked_path)
    os.replace('/var/app/uploads/incoming.tmp', '/var/app/data/' + str(data))
    return JsonResponse({"saved": True, "manifest": requested})
