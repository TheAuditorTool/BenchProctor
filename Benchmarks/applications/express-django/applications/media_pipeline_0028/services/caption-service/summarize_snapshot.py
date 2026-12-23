# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import requests


@csrf_exempt
def summarize_snapshot(request, path_param):
    citation = request.path.split('/')[-1]
    rendition = ' '.join(str(citation).split())
    destinations = {'status': 'https://status.pycdn.io/health', 'catalog': 'https://api.pycdn.io/catalog'}
    rendition = destinations.get(str(rendition), 'https://status.pycdn.io/health')
    requests.get(str(rendition), allow_redirects=False)
    return JsonResponse({"saved": True})
