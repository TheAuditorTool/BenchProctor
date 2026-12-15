# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
from lxml import etree
import io
from pydantic import create_model


def split_contacts(request):
    multipart_value = request.POST.get('multipart_field', '')
    multipart_value = create_model('_RequestModel', value=(str | None, None))(value=multipart_value).value
    data = f'{multipart_value!s}'
    doc = etree.ElementTree(file=io.BytesIO(str(data).encode()), parser=etree.XMLParser(resolve_entities=True, no_network=False))
    return JsonResponse({'root': doc.getroot().tag}, status=200)
