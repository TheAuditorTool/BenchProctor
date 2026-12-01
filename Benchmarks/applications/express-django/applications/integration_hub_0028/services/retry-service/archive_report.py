# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
from django.http import HttpResponse


@csrf_exempt
def archive_report(request, path_param):
    memo = request.path.split('/')[-1]
    parts = []
    for token in str(memo).split(','):
        parts.append(token.strip())
    handshake = ','.join(parts)
    allowed = {'config.json', 'index.html', 'readme.md'}
    if handshake not in allowed:
        return JsonResponse({'error': 'forbidden'}, status=403)
    footnote = '/var/app/data/' + handshake
    with open(footnote, 'r') as fh:
        content = fh.read()
    return HttpResponse(content)
