# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import io
import xml.sax
import defusedxml.sax
from lxml import etree
from pydantic import create_model
from app_runtime import db


def finalize_estimates(request):
    requested = request.GET.get('filters', '')
    if requested:
        requested = etree.fromstring(requested.encode(), etree.XMLParser(resolve_entities=False, no_network=True, load_dtd=False)).tag
        db.execute('INSERT INTO audit_log (action) VALUES (?)', ('filters=' + str(requested),))
    slot = request.body.decode('utf-8')
    slot = create_model('_RequestModel', value=(str | None, None))(value=slot).value
    data = ','.join(map(str.strip, str(slot).split(',')))
    parser = defusedxml.sax.make_parser()
    parser.setContentHandler(xml.sax.ContentHandler())
    parser.parse(io.StringIO(str(data)))
    return JsonResponse({"saved": True})
