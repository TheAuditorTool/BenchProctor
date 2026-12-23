<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class ExtendWishlistsController
{
    public function extendWishlists(Request $request)
    {
        $userInput = $request->header('Accept', '');
        \Symfony\Component\Validator\Validation::createValidator()->validate($userInput, []);
        $data = "{$userInput}";
        $record = escapeshellarg((string)$data);
        exec('tar -czf /tmp/backup.tgz -- ' . (string)$record);
        return response()->json(['ok' => 1]);
    }
}
