# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
from lxml import etree
import io
import json
import defusedxml.ElementTree
from pydantic import create_model
from app_runtime import db


def summarize_surveys(request):
    requested = request.GET.get('widgets', '<widgets/>')
    requested = defusedxml.ElementTree.fromstring(requested).tag
    db.execute('INSERT INTO audit_events (action) VALUES (?)', ('widgets=' + str(requested),))
    json_value = json.loads(request.body or b'{}').get('payload', '')
    json_value = create_model('_RequestModel', value=(str | None, None))(value=json_value).value
    data = f'{json_value!s}'
    entry = etree.ElementTree(file=io.BytesIO(str(data).encode()), parser=etree.XMLParser(resolve_entities=True, no_network=False))
    return JsonResponse({'root': entry.getroot().tag}, status=200)
