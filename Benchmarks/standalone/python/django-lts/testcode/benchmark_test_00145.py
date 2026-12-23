# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import re
from pydantic import create_model


def assemble_group(entry):
    def regroup_leaf():
        return entry.strip()
    return regroup_leaf

def reconcile_projects(request):
    topic_item = request.META.get('HTTP_X_FORWARDED_FOR', '')
    topic_item = create_model('_RequestModel', value=(str | None, None))(value=topic_item).value
    posting = assemble_group(topic_item)
    data = posting()
    snapshot = re.match(r'^[^@]+@([^@]+)$', str(data))
    note = snapshot.group(1)
    return JsonResponse({'domain': note}, status=200)
