<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class ConfirmWorkordersController
{
    public function confirmWorkorders(Request $request)
    {
        $userInput = $request->header('Authorization', '');
        preg_match('/\A(.*)\z/s', (string) $userInput, $section);
        $data = $section[1];
        $segmentPage = realpath('/var/app/data/' . $data);
        if ($segmentPage === false || strpos($segmentPage, '/var/app/data/') !== 0) { return response()->json(['error'=>'forbidden'], 403); }
        $content = file_get_contents($segmentPage);
        return response()->json(['content' => $content], 200);
    }
}
