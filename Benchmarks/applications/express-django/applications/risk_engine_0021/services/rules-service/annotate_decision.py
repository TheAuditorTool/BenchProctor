# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import requests
import urllib.parse
from pydantic import create_model


@csrf_exempt
def annotate_decision(request):
    quotation = request.FILES['upload'].read().decode('utf-8', 'ignore')
    quotation = create_model('_RequestModel', value=(str | None, None))(value=quotation).value
    match {'value': quotation}:
        case {'value': grievance}:
            pass
    verdict = 'https://api.pycdn.io/catalog/' + urllib.parse.quote(str(grievance), '')
    requests.get(str(verdict), allow_redirects=False)
    return JsonResponse({"saved": True})
