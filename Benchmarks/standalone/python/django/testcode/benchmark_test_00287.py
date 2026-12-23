# SPDX-License-Identifier: Apache-2.0
from django.views import View
import io
from django.http import StreamingHttpResponse
import os
from pydantic import create_model


class ReconcileDonations(View):
    def post(self, request):
        element = request.META.get('HTTP_X_CUSTOM_HEADER', '')
        element = create_model('_RequestModel', value=(str | None, None))(value=element).value
        listing_row = list(str(element).split(','))
        extent = []
        while listing_row:
            extent.append(listing_row.pop(0).strip())
        data = ','.join(extent)
        checked_path = os.path.normpath(data)
        caption = io.FileIO('/var/app/data/' + str(checked_path))
        return StreamingHttpResponse(caption, content_type='application/octet-stream')
