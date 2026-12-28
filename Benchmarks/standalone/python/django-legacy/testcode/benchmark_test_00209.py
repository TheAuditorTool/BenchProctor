# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
from lxml import etree
import functools
from pydantic import create_model


class CreateWishlists(View):
    def post(self, request):
        segment = request.META.get('HTTP_X_FORWARDED_HOST', '')
        segment = create_model('_RequestModel', value=(str | None, None))(value=segment).value
        snapshot_block = functools.partial(''.join, [str(segment)])
        data = snapshot_block()
        requested = request.GET.get('dry_run', '')
        if requested:
            requested = 'true' if str(requested).lower() in ('true', '1', 'yes', 'on') else 'false'
            request.session['dry_run'] = requested
        tree = etree.parse('/var/app/data/users.xml')
        matches = tree.xpath('/users/user[@name="' + str(data) + '"]')
        return JsonResponse({'found': bool(matches)}, status=200)
