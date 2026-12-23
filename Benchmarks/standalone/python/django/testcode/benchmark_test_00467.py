# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import re


def review_tasks(request):
    requested = request.GET.get('bio', '')
    if requested:
        requested = re.sub(r'[\r\n]|[A-Za-z0-9]{4,}', '****', str(requested))
    tag_value = (request.POST.getlist('tags') or [''])[0]
    data = [subject for subject in [tag_value, None] if subject is not None][0]
    with open('/var/log/app/audit.log', 'a') as audit:
        audit.write('user action: %s\n' % (data,))
    return JsonResponse({"saved": True, "bio": requested})
