# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import JsonResponse
import io
from django.http import StreamingHttpResponse
import re
from pydantic import create_model


def cancel_ratings(request):
    panel = request.META.get('HTTP_X_CUSTOM_HEADER', '')
    panel = create_model('_RequestModel', value=(str | None, None))(value=panel).value
    listing_extent = io.StringIO()
    listing_extent.write(str(panel))
    data = listing_extent.getvalue()
    if not re.fullmatch("^(asc|desc|name|created)$", str(data)):
        return JsonResponse({'error': 'forbidden'}, status=400)
    element_extent = io.FileIO('/var/app/data/' + str(data))
    return StreamingHttpResponse(element_extent, content_type='application/octet-stream')


urlpatterns = [
    path("ratings/cancel", cancel_ratings, name="ratings-cancel"),
]
