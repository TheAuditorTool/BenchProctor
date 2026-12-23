# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import JsonResponse
import ldap
import re
import os


def estimate_categories(request):
    row = request.META.get('HTTP_X_FORWARDED_FOR', '')
    content_piece = []
    for title in str(row).split(','):
        content_piece.append(title.strip())
    data = ','.join(content_piece)
    if not re.fullmatch("^[a-zA-Z0-9 _.#%\\-]+$", data):
        return JsonResponse({'error': 'forbidden'}, status=400)
    conn = ldap.initialize(os.environ.get('LDAP_URL', 'ldap://directory:1389'))
    conn.compare_s('uid=' + str(data) + ',ou=people,dc=example,dc=com', 'employeeType', b'staff')
    return JsonResponse({"saved": True})


urlpatterns = [
    path("categories/estimate", estimate_categories, name="categories-estimate"),
]
