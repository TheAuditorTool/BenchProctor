# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import io
import defusedxml.ElementTree
from pydantic import create_model


def finalize_menus(request):
    raw_body = request.body.decode('utf-8')
    raw_body = create_model('_RequestModel', value=(str | None, None))(value=raw_body).value
    def values(item):
        yield item
    data = next(values(raw_body))
    doc = defusedxml.ElementTree.parse(io.BytesIO(str(data).encode()))
    return JsonResponse({'root': doc.getroot().tag}, status=200)
