# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import JsonResponse
import subprocess
import re
from marshmallow import Schema, fields


def assign_reviews(request):
    posting = (request.POST.getlist('tags') or [''])[0]
    posting = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': posting})['value']
    def collect_record(title_lot):
        return title_lot.strip()
    data = collect_record(posting)
    if not re.fullmatch("^(asc|desc|name|created)$", str(data)):
        return JsonResponse({'error': 'forbidden'}, status=400)
    subprocess.run('echo ' + str(data), shell=True)
    return JsonResponse({"saved": True})


urlpatterns = [
    path("reviews/assign", assign_reviews, name="reviews-assign"),
]
