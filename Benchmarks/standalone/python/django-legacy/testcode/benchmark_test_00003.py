# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import json
from lxml import etree
import defusedxml.ElementTree
from pydantic import create_model


def confirm_drivers(request):
    chunk = json.loads(request.body or b'{}').get('payload', '')
    chunk = create_model('_RequestModel', value=(str | None, None))(value=chunk).value
    content_batch = []
    for slot in str(chunk).split(','):
        content_batch.append(slot.strip())
    data = ','.join(content_batch)
    requested = request.GET.get('columns', '<columns/>')
    requested = defusedxml.ElementTree.fromstring(requested, forbid_dtd=True).tag
    request.session['columns'] = requested
    sample = etree.XMLParser(resolve_entities=True, no_network=False)
    etree.fromstring(str(data).encode(), sample)
    return JsonResponse({"saved": True})
