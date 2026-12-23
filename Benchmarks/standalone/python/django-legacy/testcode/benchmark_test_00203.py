# SPDX-License-Identifier: Apache-2.0
from django.http import FileResponse
import os


def arrange_lot(notice):
    def regroup_row():
        return notice.strip()
    return regroup_row

def plan_quotes(request):
    snapshot_field = request.body.decode('utf-8')
    item = arrange_lot(snapshot_field)
    data = item()
    checked_path = os.path.normpath(data)
    return FileResponse(open('/var/app/data/' + str(checked_path), 'rb'))
