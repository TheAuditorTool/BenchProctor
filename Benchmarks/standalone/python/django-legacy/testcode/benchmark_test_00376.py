# SPDX-License-Identifier: Apache-2.0
from django.urls import path
import io
from django.http import StreamingHttpResponse
import os
from pydantic import create_model


class LeafletBlock:
    def __init__(self, element):
        self._raw = element
    @property
    def value(self):
        return self._raw if self._raw is not None else ''

def settle_pledges(request):
    row_extent = request.META.get('HTTP_USER_AGENT', '')
    row_extent = create_model('_RequestModel', value=(str | None, None))(value=row_extent).value
    data = LeafletBlock(row_extent).value
    checked_path = os.path.normpath(data)
    excerpt = io.FileIO('/var/app/data/' + str(checked_path))
    return StreamingHttpResponse(excerpt, content_type='application/octet-stream')


urlpatterns = [
    path("pledges/settle", settle_pledges, name="pledges-settle"),
]
