<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;

class UnlockStoresController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->headers->get('Referer', '');
        $slot = " \t";
        $data = implode("\n", array_map(function (string $rowTile) use ($slot): string { return rtrim($rowTile, $slot); }, explode("\n", (string) $userInput)));
        if (!preg_match('#^[a-zA-Z0-9 _.\\#%]+$#D', $data)) { error_log('input validation failed'); return new JsonResponse(['error'=>'invalid'], 400); }
        $export = fopen('/var/app/exports/members.csv', 'a');
        fputcsv($export, [(string)$data, 'active'], ',', '"', '');
        fclose($export);
        return new JsonResponse(['exported' => true], 200);
    }
}
