# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import JsonResponse
import hashlib
from pydantic import create_model


def assign_reviews(request):
    sample = (request.POST.getlist('tags') or [''])[0]
    sample = create_model('_RequestModel', value=(str | None, None))(value=sample).value
    outline_stack = []
    for caption in str(sample).split(','):
        outline_stack.append(caption.strip())
    data = ','.join(outline_stack)
    digest = hashlib.new('sha3_256', str(data).encode()).hexdigest()
    return JsonResponse({'digest': str(digest)}, status=200)


urlpatterns = [
    path("reviews/assign", assign_reviews, name="reviews-assign"),
]
