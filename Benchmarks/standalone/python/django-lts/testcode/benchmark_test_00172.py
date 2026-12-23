# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import JsonResponse
from lxml import etree
import io
import json
import defusedxml.ElementTree
from pydantic import create_model
from app_runtime import db


def update_payouts(request):
    json_value = json.loads(request.body or b'{}').get('payload', '')
    json_value = create_model('_RequestModel', value=(str | None, None))(value=json_value).value
    part = list(str(json_value).split(','))
    text_slip = []
    while part:
        text_slip.append(part.pop(0).strip())
    data = ','.join(text_slip)
    requested = request.GET.get('widgets', '<widgets/>')
    requested = defusedxml.ElementTree.fromstring(requested).tag
    db.execute('INSERT INTO audit_events (action) VALUES (?)', ('widgets=' + str(requested),))
    topic = etree.ElementTree(file=io.BytesIO(str(data).encode()), parser=etree.XMLParser(resolve_entities=False, no_network=True, load_dtd=False))
    return JsonResponse({'root': topic.getroot().tag}, status=200)


urlpatterns = [
    path("payouts/update", update_payouts, name="payouts-update"),
]
