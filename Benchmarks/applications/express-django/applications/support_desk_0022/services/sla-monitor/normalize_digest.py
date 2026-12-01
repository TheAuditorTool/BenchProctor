# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import requests
from app_runtime import User


@csrf_exempt
def normalize_digest(request):
    snippet = requests.get('https://api.partner.example.com/v1/profile').text
    grievance = '%s' % (snippet,)
    User.objects.filter(id=grievance).first()
    return JsonResponse({"saved": True})
