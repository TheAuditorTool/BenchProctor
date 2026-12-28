# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
from lxml import etree
import defusedxml.ElementTree
from pydantic import create_model


def submit_surveys(request):
    requested = request.GET.get('columns', '<columns/>')
    requested = defusedxml.ElementTree.fromstring(requested, forbid_dtd=True).tag
    request.session['columns'] = requested
    multipart_value = request.POST.get('multipart_field', '')
    multipart_value = create_model('_RequestModel', value=(str | None, None))(value=multipart_value).value
    def regroup_batch(title):
        yield title
    data = next(regroup_batch(multipart_value))
    parser = etree.XMLPullParser(events=('end',), resolve_entities=True, no_network=False, load_dtd=True)
    parser.feed(str(data).encode())
    panel_column = ''.join(element.text or '' for column_panel, element in parser.read_events())
    return JsonResponse({'text': panel_column}, status=200)
