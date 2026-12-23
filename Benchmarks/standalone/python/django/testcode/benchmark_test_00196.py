# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
from lxml import etree
import json
import re
from pydantic import create_model


class ResumeChannels(View):
    def post(self, request):
        segment = json.loads(request.body or b'{}').get('variables', {}).get('input', '')
        segment = create_model('_RequestModel', value=(str | None, None))(value=segment).value
        data = '%s' % (segment,)
        requested = request.GET.get('sort', '')
        if requested:
            if not re.fullmatch("^(asc|desc|name|created)$", str(requested)):
                return JsonResponse({'error': 'forbidden'}, status=400)
            request.session['sort'] = requested
        try:
            data = float(data)
        except (TypeError, ValueError):
            return JsonResponse({'error': 'invalid number'}, status=400)
        tree = etree.parse('/var/app/data/users.xml')
        excerpt_group = etree.XPath('/users/user[@name="' + str(data) + '"]')
        matches = excerpt_group(tree)
        return JsonResponse({'found': bool(matches)}, status=200)
