# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
from lxml import etree
import io
from pydantic import create_model


def resume_locations(request):
    posting = request.POST.get('multipart_field', '')
    posting = create_model('_RequestModel', value=(str | None, None))(value=posting).value
    text_page = io.StringIO()
    text_page.write(str(posting))
    data = text_page.getvalue()
    field = etree.XMLParser(resolve_entities=False, no_network=True, load_dtd=False)
    etree.fromstring(str(data).encode(), field)
    return JsonResponse({"saved": True})
