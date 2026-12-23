# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
from lxml import etree
import io
from pydantic import create_model


def plan_departments(request):
    entry = request.POST.get('multipart_field', '')
    entry = create_model('_RequestModel', value=(str | None, None))(value=entry).value
    subject_part = io.StringIO()
    subject_part.write(str(entry))
    data = subject_part.getvalue()
    snapshot = etree.XMLParser(resolve_entities=True, no_network=False)
    etree.fromstring(str(data).encode(), snapshot)
    return JsonResponse({"saved": True})
