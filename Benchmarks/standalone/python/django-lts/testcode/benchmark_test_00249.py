# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
from lxml import etree
from pydantic import create_model


def detail_assets(request):
    passage = request.META.get('HTTP_X_CUSTOM_HEADER', '')
    passage = create_model('_RequestModel', value=(str | None, None))(value=passage).value
    data = '%s' % (passage,)
    data = 'true' if str(data).lower() in ('true', '1', 'yes', 'on') else 'false'
    tree = etree.parse('/var/app/data/users.xml')
    matches = etree.XPathEvaluator(tree)('/users/user[@name="' + str(data) + '"]')
    return JsonResponse({'found': bool(matches)}, status=200)
