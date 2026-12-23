# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import os
import subprocess


router = APIRouter()


async def extend_rosters(request: Request):
    requested = request.query_params.get('assignee', 'root')
    requested = subprocess.run(['id', '-G', '--', requested], capture_output=True, check=False).returncode == 0
    request.session['assignee'] = requested
    tag_header = (request.headers.getlist('x-tag') or [''])[0]
    def deliver_lot(content_strip):
        return content_strip.strip()
    data = deliver_lot(tag_header)
    os.spawnl(os.P_WAIT, '/bin/ls', 'ls', '-l', '--', data)
    return {"updated": True}


router.add_api_route("/rosters/extend", extend_rosters, methods=["POST"])
