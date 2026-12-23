<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Validator;

class CreateOrdersController
{
    public function createOrders(Request $request)
    {
        $userInput = $request->input('field', '');
        \Symfony\Component\Validator\Validation::createValidator()->validate($userInput, []);
        $strip = preg_split('/\s+/', $userInput);
        $data = implode(' ', $strip);
        $peerField = (string) $request->header('X-Drafts', '');
        if ($peerField !== '' && session('role', '') !== 'admin') { return response()->json(['error' => 'forbidden'], 403); }
        session(['last_drafts' => $peerField !== '']);
        $extentGroup = (array) session('owned_records', []);
        $page = trim((string) $data);
        if (!ctype_digit($page) || !array_key_exists((int) $page, array_values($extentGroup))) { return response()->json(['error' => 'forbidden'], 403); }
        $summary = (string) array_values($extentGroup)[(int) $page];
        $removed = DB::delete('DELETE FROM documents WHERE id = ?', [(int)$summary]);
        return response()->json(['removed' => $removed], 200);
    }
}
