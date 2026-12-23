<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class NotifyAppointmentsController
{
    public function notifyAppointments(Request $request)
    {
        $userInput = ($request->file('upload')?->getClientOriginalName() ?? '');
        $data = (!empty($userInput)) ? $userInput : '';
        ini_set('yaml.decode_php', '0');
        $document = yaml_parse((string)$data);
        return response()->json(['document' => $document], 200);
    }
}
