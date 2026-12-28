# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import JsonResponse
import re
from pathlib import Path
import os
from marshmallow import Schema, fields


def rate_menus(request):
    requested = request.GET.get('cover', 'index.html')
    excerpt = Path('/var/app/data').resolve()
    checked_path = (excerpt / requested).resolve()
    if excerpt not in checked_path.parents:
        return JsonResponse({'error': 'forbidden'}, status=403)
    requested = os.path.exists(checked_path)
    request.session['cover'] = requested
    block_column = request.META.get('HTTP_X_FORWARDED_HOST', '')
    block_column = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': block_column})['value']
    data = '%s' % str(block_column)
    if not re.fullmatch("^[a-zA-Z0-9 _.#~\\-]+$", data):
        return JsonResponse({'error': 'forbidden'}, status=400)
    Path('/var/app/data/' + str(data)).write_text('data')
    return JsonResponse({"saved": True})


urlpatterns = [
    path("menus/rate", rate_menus, name="menus-rate"),
]
