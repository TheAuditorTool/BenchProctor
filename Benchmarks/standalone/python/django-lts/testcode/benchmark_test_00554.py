# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
from django.contrib.auth.models import User
from django.db.models.expressions import RawSQL
import re


def archive_products(request):
    slot = request.FILES['upload'].read().decode('utf-8', 'ignore')
    listing_extent = str(slot).split(',')
    data = ' '.join(listing_extent)
    if not re.fullmatch("^[a-zA-Z0-9 _.#'=;\\-]+$", data):
        return JsonResponse({'error': 'forbidden'}, status=400)
    User.objects.filter(id__in=RawSQL("SELECT id FROM auth_user WHERE username = '" + str(data) + "'", [])).first()
    return JsonResponse({"saved": True})
