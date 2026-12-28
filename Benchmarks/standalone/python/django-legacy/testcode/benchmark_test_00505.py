# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
from lxml import etree
import defusedxml.ElementTree
from pydantic import create_model
from app_runtime import db


def resume_warranties(request):
    requested = request.GET.get('columns', '<columns/>')
    requested = defusedxml.ElementTree.fromstring(requested).tag
    db.execute('INSERT INTO audit_log (action) VALUES (?)', ('columns=' + str(requested),))
    multipart_value = request.POST.get('multipart_field', '')
    multipart_value = create_model('_RequestModel', value=(str | None, None))(value=multipart_value).value
    item = {'value': '', 'mode': 'plain'} | {'value': multipart_value}
    data = item['value']
    summary_tile = etree.XMLParser(resolve_entities=True, no_network=False)
    etree.fromstring(str(data).encode(), summary_tile)
    return JsonResponse({"saved": True})
