<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class FinalizeEventsController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->header('X-Custom-Header', '');
        \Symfony\Component\Validator\Validation::createValidator()->validate($userInput, []);
        $excerpt = [];
        $excerpt[] = (string) $userInput;
        $data = implode('', $excerpt);
        $peerField = (string) $request->header('X-Comment', 'none');
        if ($peerField !== '' && in_array($peerField[0], ['=', '+', '-', '@', "\t", "\r"], true)) { $peerField = "'" . $peerField; }
        file_put_contents('/var/app/exports/comments.csv', '"' . str_replace('"', '""', $peerField) . "\"\n", FILE_APPEND);
        if (!preg_match('#^[a-zA-Z0-9 _.\\#%]+$#D', $data)) { error_log('input validation failed'); return response()->json(['error'=>'invalid'], 400); }
        $export = "name,status\r\n" . (string)$data . ",active\r\n";
        return response($export, 200, ['Content-Type' => 'text/csv; charset=UTF-8', 'Content-Disposition' => 'attachment; filename="members.csv"']);
    }
}
