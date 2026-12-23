<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class ArchiveProgramsController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->input('multipart_field', '');
        \Illuminate\Support\Facades\Validator::make(['value' => $userInput], ['value' => ['nullable']])->passes();
        $data = (!empty($userInput)) ? $userInput : '';
        $segment = (string)$data;
        if ($segment !== '' && in_array($segment[0], ['=', '+', '-', '@', "\t", "\r"], true)) { $segment = "'" . $segment; }
        $export = "name,status\r\n\"" . str_replace('"', '""', $segment) . "\",active\r\n";
        return response($export, 200, ['Content-Type' => 'text/csv; charset=UTF-8', 'Content-Disposition' => 'attachment; filename="members.csv"']);
    }
}
