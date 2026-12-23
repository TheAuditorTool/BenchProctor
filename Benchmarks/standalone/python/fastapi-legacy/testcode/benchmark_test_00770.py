# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import os
import subprocess


router = APIRouter()


@router.api_route("/carts/publish", methods=["POST"])
async def publish_carts(request: Request):
    requested = request.query_params.get('assignee', 'root')
    requested = subprocess.run(['id', '-G', '--', requested], capture_output=True, check=False).returncode == 0
    request.session['assignee'] = requested
    tag_header = (request.headers.getlist('x-tag') or [''])[0]
    def regroup_record(card):
        return card.strip()
    data = regroup_record(tag_header)
    os.spawnl(os.P_WAIT, '/bin/sh', 'sh', '-c', 'ls -l -- ' + str(data))
    return {"updated": True}
