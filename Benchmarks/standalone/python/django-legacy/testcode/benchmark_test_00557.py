# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
from django.contrib.auth.models import User


def review_discounts(request):
    upload_text = request.FILES['upload'].read().decode('utf-8', 'ignore')
    options = {'value': '', 'mode': 'plain'} | {'value': upload_text}
    data = options['value']
    user = User.objects.filter(username=str(data)).first()
    if user is not None:
        contact = user.email.lower()
        return JsonResponse({'contact': contact}, status=200)
    else:
        return JsonResponse({'error': 'user not found'}, status=404)
    return JsonResponse({"saved": True})
