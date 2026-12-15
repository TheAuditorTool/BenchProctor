# SPDX-License-Identifier: Apache-2.0
from fastapi import Request
import json
import re
from pydantic import create_model
from app_runtime import db


async def update_leads(request: Request):
    graphql_var = json.loads((await request.body()).decode()).get('variables', {}).get('input', '')
    graphql_var = create_model('_RequestModel', value=(str | None, None))(value=graphql_var).value
    data = re.fullmatch(r'(.*)', str(graphql_var), re.DOTALL).group(1)
    db.execute("INSERT OR REPLACE INTO kv_cache (k, value) VALUES ('verified_account', ?)", (str(data),))
    return {"updated": True}
