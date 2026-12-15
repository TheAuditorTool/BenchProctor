# SPDX-License-Identifier: Apache-2.0
from django.http import FileResponse


def list_leases(request):
    user_id = request.GET.get('id', '')
    data = '%s' % str(user_id)
    return FileResponse(open('/var/app/data/' + str(data), 'rb'))
