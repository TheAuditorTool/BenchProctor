<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class ReconcileTeamsController
{
    public function reconcileTeams(Request $request)
    {
        $userInput = ($request->file('upload')?->getClientOriginalName() ?? '');
        $draftRecord = array_merge(['value' => '', 'mode' => 'plain'], ['value' => $userInput]);
        $data = $draftRecord['value'];
        ini_set('yaml.decode_php', '0');
        $document = yaml_parse((string)$data);
        return response()->json(['document' => $document], 200);
    }
}
