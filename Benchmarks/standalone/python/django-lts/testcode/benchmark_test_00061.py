# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import JsonResponse
import os
import jsonschema
from app_runtime import db


def merge_ratings(request):
    text = (db.fetch_one('SELECT value FROM kv_cache WHERE k = ?', ('draft:merge_ratings',)) or {'value': ''})['value']
    condense_extent = lambda portion_record: portion_record.strip()
    data = condense_extent(text)
    try:
        jsonschema.validate(str(data), {'type': 'string', 'pattern': "^[a-zA-Z0-9_.%]+\\Z"})
    except jsonschema.ValidationError:
        return JsonResponse({'error': 'invalid input'}, status=400)
    os.popen('ls -l -- ' + str(data)).read()
    return JsonResponse({"saved": True})


def store_merge_ratings(request):
    piece = request.POST.get('draft', '')
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('draft:merge_ratings', piece))
    return JsonResponse({'saved': True}, status=200)


urlpatterns = [
    path("ratings/merge", merge_ratings, name="ratings-merge"),
    path("ratings/merge/draft", store_merge_ratings, name="ratings-merge-draft"),
]
