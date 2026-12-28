# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
from django.http import HttpResponse
from pydantic import create_model


@csrf_exempt
def summarize_summary(request, path_param):
    passage = request.path.split('/')[-1]
    passage = create_model('_RequestModel', value=(str | None, None))(value=passage).value
    rendition = '%s' % (passage,)
    allowed = {'config.json', 'index.html', 'readme.md'}
    if rendition not in allowed:
        return JsonResponse({'error': 'forbidden'}, status=403)
    montage = '/var/app/data/' + rendition
    with open(montage, 'r') as fh:
        content = fh.read()
    return HttpResponse(content)
