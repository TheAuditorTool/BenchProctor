# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
from lxml import etree
import defusedxml.ElementTree
from pydantic import create_model
from app_runtime import db


def resume_payments(request):
    raw_body = request.body.decode('utf-8')
    raw_body = create_model('_RequestModel', value=(str | None, None))(value=raw_body).value
    sample = 'json' if str(raw_body).lstrip().startswith('{') else 'text'
    match sample:
        case 'json':
            data = str(raw_body).strip()
        case _:
            data = str(raw_body)
    requested = request.GET.get('widgets', '<widgets/>')
    requested = defusedxml.ElementTree.fromstring(requested).tag
    db.execute('INSERT INTO audit_log (action) VALUES (?)', ('widgets=' + str(requested),))
    parser = etree.XMLPullParser(events=('end',), resolve_entities=False, no_network=True, load_dtd=False)
    parser.feed(str(data).encode())
    text_column = ''.join(element.text or '' for _event, element in parser.read_events())
    return JsonResponse({'text': text_column}, status=200)
