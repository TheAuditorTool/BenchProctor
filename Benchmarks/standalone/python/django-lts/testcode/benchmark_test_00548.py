# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
from lxml import etree
import defusedxml.ElementTree
from pydantic import create_model
from app_runtime import db


def confirm_benefits(request):
    clause = request.body.decode('utf-8')
    clause = create_model('_RequestModel', value=(str | None, None))(value=clause).value
    data = '{}'.format(clause)
    requested = request.GET.get('widgets', '<widgets/>')
    requested = defusedxml.ElementTree.fromstring(requested).tag
    db.execute('INSERT INTO audit_log (action) VALUES (?)', ('widgets=' + str(requested),))
    parser = etree.XMLPullParser(events=('end',), resolve_entities=True, no_network=False, load_dtd=True)
    parser.feed(str(data).encode())
    draft_leaf = ''.join(element.text or '' for heading_record, element in parser.read_events())
    return JsonResponse({'text': draft_leaf}, status=200)
