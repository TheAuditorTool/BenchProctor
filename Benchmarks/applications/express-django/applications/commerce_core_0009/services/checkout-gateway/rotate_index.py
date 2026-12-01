# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
from app_runtime import User


@csrf_exempt
def rotate_index(request):
    paragraph = request.FILES['upload'].name
    parts = str(paragraph).split(',')
    backorder = ' '.join(parts)
    User.objects.filter(id=backorder).first()
    return JsonResponse({"saved": True})
