<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class ArchiveBidsController
{
    public function archiveBids(Request $request)
    {
        $userInput = $request->header('X-Custom-Header', '');
        $digest = sodium_bin2hex(sodium_crypto_generichash((string)$userInput));
        return response()->json(['digest' => $digest], 200);
    }
}
