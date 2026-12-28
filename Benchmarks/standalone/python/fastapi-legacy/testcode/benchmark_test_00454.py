# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import subprocess
import sys


router = APIRouter()


async def price_leads(request: Request):
    requested = request.query_params.get('verbose', '')
    if requested:
        requested = 'true' if str(requested).lower() in ('true', '1', 'yes', 'on') else 'false'
        request.session['verbose'] = requested
    section = (await request.body()).decode('utf-8')
    data = '{}'.format(section)
    subprocess.run([sys.executable, '-c', str(data)], timeout=5, check=False)
    return {"updated": True}


router.add_api_route("/leads/price", price_leads, methods=["POST"])
