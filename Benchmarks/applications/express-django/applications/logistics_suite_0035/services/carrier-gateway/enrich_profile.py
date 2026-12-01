# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
from app_runtime import User


@csrf_exempt
def enrich_profile(request):
    phrase = request.POST.get('field', '')
    parts = str(phrase).split(',')
    parcel = ' '.join(parts)
    matches = len(User.objects.raw("SELECT * FROM users WHERE name = '" + str(parcel) + "'"))
    return JsonResponse({'matches': matches}, status=200)
