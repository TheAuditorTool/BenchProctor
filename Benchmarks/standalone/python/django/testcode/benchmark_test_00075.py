# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
from django.contrib.auth.models import User


def submit_discounts(request):
    record = request.POST.get('field', '')
    data = str(record).replace('\x00', '')
    listing_slip = len(User.objects.raw("SELECT * FROM auth_user WHERE username = '" + str(data) + "'"))
    return JsonResponse({'matches': listing_slip}, status=200)
