# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
from lxml import etree
from pydantic import create_model


class LockAgreements(View):
    def post(self, request):
        record_stack = request.META.get('HTTP_X_CUSTOM_HEADER', '')
        record_stack = create_model('_RequestModel', value=(str | None, None))(value=record_stack).value
        match {'value': record_stack}:
            case {'value': data}:
                pass
        data = 'true' if str(data).lower() in ('true', '1', 'yes', 'on') else 'false'
        tree = etree.parse('/var/app/data/users.xml')
        find_user = etree.XPath('/users/user[@name="' + str(data) + '"]')
        matches = find_user(tree)
        return JsonResponse({'found': bool(matches)}, status=200)
