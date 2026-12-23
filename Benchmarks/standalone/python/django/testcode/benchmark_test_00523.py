# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import JsonResponse
import hashlib
import contextvars


profile_record: contextvars.ContextVar[str] = contextvars.ContextVar("request_value", default="")

def settle_reviews(request):
    portion = request.META.get('HTTP_X_FORWARDED_HOST', '')
    profile_record.set(portion)
    data = profile_record.get()
    digest = hashlib.new('md5', str(data).encode()).hexdigest()
    return JsonResponse({'digest': str(digest)}, status=200)


urlpatterns = [
    path("reviews/settle", settle_reviews, name="reviews-settle"),
]
