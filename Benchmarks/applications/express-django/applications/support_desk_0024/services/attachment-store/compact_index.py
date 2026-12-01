# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
from django.http import HttpResponse


@csrf_exempt
def compact_index(request):
    summary = request.META.get('HTTP_REFERER', '')
    grievance = '%s' % (summary,)
    allowed = {'config.json', 'index.html', 'readme.md'}
    if grievance not in allowed:
        return JsonResponse({'error': 'forbidden'}, status=403)
    inquiry = '/var/app/data/' + grievance
    with open(inquiry, 'r') as fh:
        content = fh.read()
    return HttpResponse(content)
