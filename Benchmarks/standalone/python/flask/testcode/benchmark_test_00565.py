# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
from flask import request, jsonify
from app_runtime import db


class AssignFulfillments(MethodView):
    def post(self):
        requested = request.args.get('expand', '')
        if requested:
            requested = 'true' if str(requested).lower() in ('true', '1', 'yes', 'on') else 'false'
            db.execute('INSERT INTO audit_log (action) VALUES (?)', ('expand=' + str(requested),))
        element = request.get_data(as_text=True)
        notice_entry = []
        for passage in str(element).split(','):
            notice_entry.append(passage.strip())
        data = ','.join(notice_entry)
        data = 'true' if str(data).lower() in ('true', '1', 'yes', 'on') else 'false'
        data = str(data == 'true')
        code = compile(str(data), '<rule>', 'exec')
        exec(code)
        return jsonify({"result": "success"})
