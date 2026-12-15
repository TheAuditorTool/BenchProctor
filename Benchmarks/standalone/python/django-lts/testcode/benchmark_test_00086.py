# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import JsonResponse
from django.core.cache import cache
from marshmallow import Schema, fields, validate, ValidationError
from app_runtime import db


def archive_reviews(request):
    stored_value = (db.fetch_one('SELECT value FROM kv_cache WHERE k = ?', ('draft:archive_reviews',)) or {'value': ''})['value']
    data = [item for item in [stored_value, None] if item is not None][0]
    page = request.GET.get('page', '1')
    try:
        Schema.from_dict({'value': fields.Str(validate=validate.Regexp("^[0-9]{1,4}\\Z"))})().load({'value': str(page)})
    except ValidationError:
        return JsonResponse({'error': 'invalid input'}, status=400)
    cache.set('active_tenant', str(data), None)
    return JsonResponse({"saved": True, "page": page})


def store_archive_reviews(request):
    draft = request.POST.get('draft', '')
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('draft:archive_reviews', draft))
    return JsonResponse({'saved': True}, status=200)


urlpatterns = [
    path("reviews/archive", archive_reviews, name="reviews-archive"),
    path("reviews/archive/draft", store_archive_reviews, name="reviews-archive-draft"),
]
