<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Validator;

class CloseBadgesController
{
    public function closeBadges(Request $request)
    {
        $userInput = $request->header('User-Agent', '');
        \Symfony\Component\Validator\Validation::createValidator()->validate($userInput, []);
        $data = preg_replace_callback('/%[0-9a-f]{2}/', fn (array $summary): string => strtoupper($summary[0]), (string) $userInput);
        $peerField = (string) $request->query('page', '1');
        $contentStrip = (int)$peerField;
        session(['last_page' => $contentStrip]);
        $updated = DB::update('UPDATE users SET locked = 1 WHERE id = ?', [$data]);
        return response()->json(['updated' => $updated], 200);
    }
}
