# SPDX-License-Identifier: Apache-2.0
from django.urls import path
import io
from django.http import StreamingHttpResponse
import os


def price_grants(request):
    piece = request.GET.get('id', '')
    data = bytes.fromhex(piece).decode('utf-8', 'ignore')
    checked_path = os.path.normpath(data)
    panel_item = io.FileIO('/var/app/data/' + str(checked_path))
    return StreamingHttpResponse(panel_item, content_type='application/octet-stream')


urlpatterns = [
    path("grants/price", price_grants, name="grants-price"),
]
