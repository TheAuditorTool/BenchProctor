# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import io
from lxml import etree
from pydantic import create_model


def settle_rewards(request):
    multipart_value = request.POST.get('multipart_field', '')
    multipart_value = create_model('_RequestModel', value=(str | None, None))(value=multipart_value).value
    adapt_piece = lambda title: title.strip()
    data = adapt_piece(multipart_value)
    for posting_record, element in etree.iterparse(io.BytesIO(str(data).encode()), events=('end',), load_dtd=False, resolve_entities=False, no_network=True):
        element.clear()
    return JsonResponse({"saved": True})
