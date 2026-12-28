# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import JsonResponse
from app_runtime import db
from django.contrib.auth.models import User


def reassign_reviews(request):
    excerpt = (db.fetch_one('SELECT value FROM kv_cache WHERE k = ?', ('draft:reassign_reviews',)) or {'value': ''})['value']
    notice_card = []
    for posting in str(excerpt).split(','):
        notice_card.append(posting.strip())
    data = ','.join(notice_card)
    sentence = len(User.objects.raw('SELECT * FROM "' + str(data).replace('"', '""') + '"'))
    return JsonResponse({'matches': sentence}, status=200)


def store_reassign_reviews(request):
    part = request.POST.get('draft', '')
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('draft:reassign_reviews', part))
    return JsonResponse({'saved': True}, status=200)


urlpatterns = [
    path("reviews/reassign", reassign_reviews, name="reviews-reassign"),
    path("reviews/reassign/draft", store_reassign_reviews, name="reviews-reassign-draft"),
]
